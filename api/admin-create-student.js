// Schüler als Admin selbst anlegen.
// POST { name, email, credits?, birthday?, art? } + Authorization: Bearer <Admin-Access-Token>
//
// art: 'premium' | 'community' | 'alt'   (fehlt art, bleibt es wie frueher: 'alt')
//
// Julia, 18.10.2026: "wenn ich neuen Schueler anlegen moechte per hand
// muss ich auswaehlen ob es premium community oder alte schueler ist"
// und, als Anlass: "ich moechte einen Schueler anlegen, der per
// ueberweisung premium bezahlt hat."
//
// Wer per Ueberweisung zahlt, hat keinen Kunden bei Stripe. Der
// naechtliche Abgleich (api/pruefe-mitgliedschaften.js) laesst solche
// Profile unangetastet — er traegt sie in 'ohne_stripe' ein und geht
// weiter. Ein von Hand gesetztes Premium wird also nicht ueber Nacht
// wieder abgeschaltet.
// 1) prüft, dass der Aufrufer Admin ist
// 2) legt den Auth-User an (oder findet bestehenden)
// 3) schreibt/aktualisiert das Profil (Name, Guthaben, Geburtstag, Status 'aktiv')
// 4) erzeugt einen Passwort-Setzen-Link und schickt eine gebrandete Einladungs-Mail (Brevo)
import { createClient } from '@supabase/supabase-js';
/* Die WhatsApp-Gruppe gehoert seit dem 31.10.2026 in jede
   Begruessungsmail — Julia: "Das ist ganz wichtig." */
import { gruppeBlockHtml } from './_whatsapp-gruppe-mail.js';
import { rahmen, kicker, titel, absatz, knopf, link as textLink, liste, gruss, FARBE } from './_mail-design.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  let { name, email, credits, birthday, art } = req.body || {};
  art = ['premium', 'community', 'alt', 'lehrer'].includes(String(art || '')) ? String(art) : 'alt';
  /* Julia, 08.12.2026: Lehrkraefte bekommen eine eigene Einladung, nicht die Schueler-Willkommensmail. */
  const lehrer = art === 'lehrer';
  email = (email || '').trim().toLowerCase();
  name = (name || '').trim();
  credits = Number.isFinite(+credits) ? Math.max(0, parseInt(credits, 10)) : 0;
  birthday = birthday || null; // 'YYYY-MM-DD' oder null
  if (!token || !email || !email.includes('@')) return res.status(400).json({ error: 'bad_request' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';

  // 1) Aufrufer muss Admin sein
  const { data: { user: caller } = {}, error: uerr } = await sb.auth.getUser(token);
  if (uerr || !caller) return res.status(401).json({ error: 'unauthorized' });
  const { data: me } = await sb.from('profiles').select('is_admin').eq('id', caller.id).maybeSingle();
  if (!me || !me.is_admin) return res.status(403).json({ error: 'not_admin' });

  // 2) Auth-User anlegen (E-Mail gilt als bestätigt, da von Admin angelegt)
  let userId = null, existed = false;
  const { data: created, error: cErr } = await sb.auth.admin.createUser({
    email, email_confirm: true, user_metadata: { name },
  });
  if (created && created.user) {
    userId = created.user.id;
  } else if (cErr) {
    // evtl. existiert die E-Mail schon -> bestehenden User finden
    const { data: list } = await sb.auth.admin.listUsers({ page: 1, perPage: 1000 });
    const found = (list && list.users || []).find(u => (u.email || '').toLowerCase() === email);
    if (!found) return res.status(400).json({ error: 'create_failed', detail: cErr.message });
    userId = found.id; existed = true;
  }

  // 3) Profil schreiben/aktualisieren
  if (!existed) {
    // NEUER Schüler: voll anlegen (Status aktiv, Guthaben wie eingegeben)
    const prof = { id: userId, email, name: name || null, credits, status: 'aktiv' };
    if (birthday) prof.birthday = birthday;
    /* Die Mitgliedschaft wie bei einem Kauf setzen — nur eben ohne
       Stripe. tier_ab entscheidet, ab wann gebucht werden darf
       (book_class vergleicht es mit dem Datum DER STUNDE); vor dem
       Start ist das der 1. November, danach gilt es sofort.
       pass_until oeffnet die Lernplattform — grosszuegig gesetzt, weil
       bei einer Ueberweisung niemand monatlich nachtraegt; Julia
       korrigiert es in der Schuelerkarte, wenn jemand aufhoert. */
    if (art === 'premium' || art === 'community') {
      const START = Date.parse('2026-11-01T00:00:00+01:00');
      prof.tier = art;
      if (art === 'premium' && Date.now() < START) prof.tier_ab = '2026-11-01';
      const bis = new Date(Math.max(Date.now(), START));
      bis.setDate(bis.getDate() + 31);
      prof.pass_until = bis.toISOString();
    } else if (lehrer) {
      prof.is_teacher = true;
      prof.alt_schueler = false;
    } else {
      /* Alte Schueler: kein Tarif, sie buchen ueber ihr Guthaben.
         Julia, 18.10.2026: "ab dem 01.11 gibt es dann eh keine ALTE
         schueler mehr" — die Einstellung verschwindet im Formular
         von selbst, sobald der Club laeuft. */
      prof.alt_schueler = true;
    }
    const { error: pErr } = await sb.from('profiles').upsert(prof, { onConflict: 'id' });
    if (pErr) return res.status(500).json({ error: 'profile_failed', detail: pErr.message });
    // Startguthaben protokollieren, damit das Guthabenprotokoll spaeter aufgeht.
    // Ohne diesen Eintrag stehen im Protokoll nur die Abzuege und niemand kann
    // nachrechnen, woher das Guthaben urspruenglich kam.
    if (credits > 0) {
      const { error: lErr } = await sb.from('credit_log')
        .insert({ user_id: userId, change: credits, reason: 'startguthaben' });
      if (lErr) console.error('credit_log (Startguthaben) fehlgeschlagen:', lErr.message);
    }
  } else {
    // BESTEHENDER Schüler: NICHTS überschreiben! Status & Guthaben bleiben unangetastet.
    // Nur einen noch fehlenden Namen / Geburtstag ergänzen.
    const patch = {};
    if (name) patch.name = name;
    if (birthday) patch.birthday = birthday;
    /* Bei einem bestehenden Konto wird weiter nichts ueberschrieben —
       mit einer Ausnahme: wer gerade per Ueberweisung bezahlt hat,
       soll seine Mitgliedschaft auch bekommen. Ein BESTEHENDES Premium
       wird dabei nie zu Community zurueckgestuft. */
    if (art === 'premium' || art === 'community') {
      const { data: alt0 } = await sb.from('profiles').select('tier,pass_until').eq('id', userId).maybeSingle();
      const hatPremium = /premium/.test(String((alt0 && alt0.tier) || ''));
      if (!(hatPremium && art === 'community')) {
        const START = Date.parse('2026-11-01T00:00:00+01:00');
        patch.tier = art;
        patch.status = 'aktiv';
        if (art === 'premium' && Date.now() < START) patch.tier_ab = '2026-11-01';
        const bis = new Date(Math.max(Date.now(), START));
        bis.setDate(bis.getDate() + 31);
        const jetzt = alt0 && alt0.pass_until ? new Date(alt0.pass_until) : null;
        patch.pass_until = (jetzt && jetzt > bis) ? jetzt.toISOString() : bis.toISOString();
      }
    }
    if (lehrer) { patch.is_teacher = true; patch.alt_schueler = false; }
    if (Object.keys(patch).length) {
      const { error: pErr } = await sb.from('profiles').update(patch).eq('id', userId);
      if (pErr) return res.status(500).json({ error: 'profile_failed', detail: pErr.message });
    }
  }

  // 3b) Lehrkraft: in die Lehrerliste (Kalender/Klassen) eintragen, falls noch nicht drin
  if (lehrer) {
    const { data: schon } = await sb.from('teachers').select('id').eq('profile_id', userId).maybeSingle();
    if (!schon) {
      const { data: alle } = await sb.from('teachers').select('sort_order');
      const max = Math.max(0, ...((alle || []).map(t => t.sort_order || 0)));
      const FARBEN = ['#0e8a6a', '#c2410c', '#1d4ed8', '#9d174d', '#4d7c0f', '#7c3aed'];
      await sb.from('teachers').insert({ name: (name || email).split(' ')[0], email, profile_id: userId,
        active: true, sort_order: max + 1, color: FARBEN[(max + 1) % FARBEN.length] });
    }
  }

  // 4) Passwort-Setzen-Link erzeugen + Einladungs-Mail
  let mailed = false;
  if (process.env.BREVO_API_KEY) {
    try {
      const { data: link } = await sb.auth.admin.generateLink({
        type: 'recovery', email,
        options: { redirectTo: `${site}/passwort.html` },
      });
      const actionLink = link && link.properties && link.properties.action_link;
      if (actionLink) {
        const vorname = (name || '').split(' ')[0] || 'du';
        const r = await fetch('https://api.brevo.com/v3/smtp/email', {
          method: 'POST',
          headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sender: { name: 'Julia | deutschoderwas', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
            replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
            to: [{ email, name: name || undefined }],
            subject: lehrer ? 'Willkommen im Team von deutschoderwas – dein Lehrerzugang' : 'Willkommen im deutschoderwas Club – richte dein Passwort ein 💛',
            htmlContent: lehrer ? lehrerEmail({ vorname, site, actionLink }) : welcomeEmail({ vorname, site, actionLink }),
          }),
        });
        mailed = r.ok;
      }
    } catch (e) { /* Mail-Fehler nicht hart werfen */ }
  }

  return res.status(200).json({ ok: true, user_id: userId, existed, mailed });
}

/* 16.12.2026: beide Einladungen im schlichten Newsletter-Design
   (api/_mail-design.js). Texte unveraendert; keine Streifen, keine
   Konturen, kein eigener Fuss — rahmen() bringt Logo und Impressum mit. */
export function welcomeEmail({ vorname, site, actionLink }) {
  return rahmen({
    vorschau: 'Willkommen! Richte jetzt dein Passwort ein und leg los. 💛',
    titelTag: 'Willkommen im deutschoderwas Club',
    inhalt:
      titel(`Willkommen, ${vorname}! 🎉`) +
      absatz('Julia hat dir einen Zugang zum <b>deutschoderwas Club</b> eingerichtet. Richte jetzt in einem Schritt dein eigenes Passwort ein – danach kannst du dich jederzeit einloggen und Stunden buchen.') +
      knopf('🔐 Passwort einrichten & loslegen', actionLink) +
      absatz(`Der Link ist aus Sicherheitsgründen zeitlich begrenzt. Falls er abgelaufen ist, gehe auf ${textLink('deutschoderwas-club.de', site)} und klicke auf „Passwort vergessen".`, `font-size:15px;color:${FARBE.grau}`) +
      gruppeBlockHtml() +
      absatz('Bis bald im Club!') +
      gruss(),
  });
}

/* Einladung fuer Lehrkraefte (08.12.2026) */
export function lehrerEmail({ vorname, site, actionLink }) {
  return rahmen({
    vorschau: 'Dein Lehrerzugang ist bereit – richte jetzt dein Passwort ein.',
    titelTag: 'Dein Lehrerzugang',
    inhalt:
      kicker('Dein Lehrerzugang') +
      titel(`Willkommen im Team, ${vorname}!`) +
      absatz('Schön, dass du dabei bist. Julia hat dir einen <b>Lehrerzugang</b> im deutschoderwas club eingerichtet. Richte jetzt dein eigenes Passwort ein – danach meldest du dich jederzeit auf deutschoderwas-club.de an.') +
      knopf('Passwort einrichten', actionLink) +
      liste([
        'Im <b>Lehrerbereich</b> siehst du deine Stunden und die Teilnehmer.',
        'Über den <b>Klassenraum</b> startest du die Stunde mit Präsentation, Tafel und Gruppen.',
        'Fragen? Schreib Julia einfach direkt.',
      ]) +
      absatz(`Der Link ist aus Sicherheitsgründen nur begrenzt gültig. Ist er abgelaufen, klick auf ${textLink('deutschoderwas-club.de', site)} beim Anmelden auf „Passwort vergessen“.`, `font-size:15px;color:${FARBE.grau}`) +
      absatz('Bis bald im Klassenraum!') +
      gruss(),
  });
}
