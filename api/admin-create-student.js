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

function welcomeEmail({ vorname, site, actionLink }) {
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
  const ff = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
  return `<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#FFF8E0;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">Willkommen! Richte jetzt dein Passwort ein und leg los. 💛</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8E0;padding:28px 14px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 12px 36px rgba(26,26,26,.10)">
        <tr><td style="height:6px;background:#1A1A1A">&nbsp;</td></tr>
        <tr><td style="height:6px;background:#DD0000">&nbsp;</td></tr>
        <tr><td style="height:6px;background:#FFCE00">&nbsp;</td></tr>
        <tr><td align="center" style="padding:26px 28px 6px">
          <div style="font-family:${ff};font-weight:800;font-size:15px;letter-spacing:.04em;color:#1A1A1A">deutschoderwas <span style="color:#DD0000">club</span></div>
          <div style="font-size:46px;line-height:1;margin:14px 0 4px">🎉</div>
          <h1 style="margin:6px 0 0;font-family:${ff};font-size:25px;font-weight:800;color:#1A1A1A">Willkommen, ${esc(vorname)}!</h1>
        </td></tr>
        <tr><td style="padding:10px 30px 0;font-family:${ff};font-size:15px;line-height:1.6;color:#1A1A1A">
          <p style="margin:0 0 10px">Julia hat dir einen Zugang zum <b>deutschoderwas Club</b> eingerichtet. Richte jetzt in einem Schritt dein eigenes Passwort ein – danach kannst du dich jederzeit einloggen und Stunden buchen.</p>
        </td></tr>
        <tr><td align="center" style="padding:18px 30px 6px">
          <a href="${esc(actionLink)}" style="display:inline-block;background:#DD0000;color:#fff;font-family:${ff};font-weight:800;font-size:15px;text-decoration:none;padding:14px 30px;border-radius:50px;box-shadow:0 6px 16px rgba(221,0,0,.28)">🔐 Passwort einrichten & loslegen</a>
        </td></tr>
        <tr><td style="padding:14px 30px 4px;font-family:${ff};font-size:13px;line-height:1.6;color:#5C4E3E">
          <p style="margin:0">Der Link ist aus Sicherheitsgründen zeitlich begrenzt. Falls er abgelaufen ist, gehe auf <a href="${esc(site)}" style="color:#DD0000">deutschoderwas-club.de</a> und klicke auf „Passwort vergessen".</p>
        </td></tr>
        <tr><td style="padding:16px 30px 4px">${gruppeBlockHtml()}</td></tr>
        <tr><td style="padding:16px 30px 4px;font-family:${ff};font-size:15px;line-height:1.6;color:#1A1A1A">
          Bis bald im Club!<br><b>Julia</b> &amp; das deutschoderwas-Team
        </td></tr>
        <tr><td style="padding:20px 30px 26px">
          <div style="border-top:1px solid #F0E5D8;padding-top:14px;font-family:${ff};font-size:12px;color:#9CA3AF;text-align:center">
            <a href="${esc(site)}" style="color:#9CA3AF;text-decoration:none">deutschoderwas-club.de</a> · Deutsch lernen, das Spaß macht 🇩🇪
          </div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

/* Einladung fuer Lehrkraefte – im neuen deutschoderwas-Design (08.12.2026) */
function lehrerEmail({ vorname, site, actionLink }) {
  const esc = (x) => String(x == null ? '' : x).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const ff = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
  const punkt = (t) => `<tr><td style="padding:4px 0;font-family:${ff};font-size:15px;line-height:1.5;color:#14181B"><span style="display:inline-block;width:20px;height:20px;border-radius:50%;background:#1B9BC0;color:#fff;text-align:center;font-size:12px;line-height:20px;font-weight:800;margin-right:8px">✓</span>${t}</td></tr>`;
  return `<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#FAF6EC;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">Dein Lehrerzugang ist bereit – richte jetzt dein Passwort ein.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF6EC;padding:28px 14px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border:1.5px solid #14181B;border-radius:20px;overflow:hidden">
        <tr><td style="height:5px;background:#14181B;font-size:0">&nbsp;</td></tr>
        <tr><td style="height:5px;background:#D42A21;font-size:0">&nbsp;</td></tr>
        <tr><td style="height:5px;background:#FFCE00;font-size:0">&nbsp;</td></tr>
        <tr><td style="padding:26px 30px 4px;font-family:${ff}">
          <div style="font-weight:800;font-size:15px;color:#14181B">deutschoderwas <span style="color:#1B9BC0">club</span></div>
          <div style="font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#1B9BC0;margin:20px 0 6px">Dein Lehrerzugang</div>
          <h1 style="margin:0;font-size:27px;font-weight:900;line-height:1.15;color:#14181B">Willkommen im Team, ${esc(vorname)}!</h1>
        </td></tr>
        <tr><td style="padding:12px 30px 0;font-family:${ff};font-size:15px;line-height:1.6;color:#39424B">
          Schön, dass du dabei bist. Julia hat dir einen <b style="color:#14181B">Lehrerzugang</b> im deutschoderwas club eingerichtet. Richte jetzt dein eigenes Passwort ein – danach meldest du dich jederzeit auf deutschoderwas-club.de an.
        </td></tr>
        <tr><td style="padding:20px 30px 8px">
          <a href="${esc(actionLink)}" style="display:inline-block;background:#D42A21;color:#fff;font-family:${ff};font-weight:800;font-size:15px;text-decoration:none;padding:14px 28px;border-radius:999px;border:1.5px solid #14181B">Passwort einrichten</a>
        </td></tr>
        <tr><td style="padding:16px 30px 0"><table role="presentation" cellpadding="0" cellspacing="0">
          ${punkt('Im <b>Lehrerbereich</b> siehst du deine Stunden und die Teilnehmer.')}
          ${punkt('Über den <b>Klassenraum</b> startest du die Stunde mit Präsentation, Tafel und Gruppen.')}
          ${punkt('Fragen? Schreib Julia einfach direkt.')}
        </table></td></tr>
        <tr><td style="padding:16px 30px 4px;font-family:${ff};font-size:13px;line-height:1.6;color:#5F6B76">
          Der Link ist aus Sicherheitsgründen nur begrenzt gültig. Ist er abgelaufen, klick auf <a href="${esc(site)}" style="color:#1B9BC0">deutschoderwas-club.de</a> beim Anmelden auf „Passwort vergessen“.
        </td></tr>
        <tr><td style="padding:16px 30px 26px;font-family:${ff};font-size:15px;line-height:1.6;color:#14181B">
          Bis bald im Klassenraum!<br><b>Julia</b> &amp; das deutschoderwas-Team
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}
