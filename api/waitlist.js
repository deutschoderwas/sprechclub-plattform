// Warteliste: speichert jede Eintragung in der Tabelle `leads` (Admin-Bereich),
// legt die Person sofort als Kontakt in Brevo an (damit sie E-Mails bekommt)
// und schickt Julia eine Benachrichtigung.
// Wird von der Clubseite (index.html) aufgerufen -> CORS offen.
// POST { name, email, whatsapp?, tarif?, niveau?, schwierigkeiten?, mehr? }
// Kein Login nötig. Die Liste selbst läuft weiter über das Google-Formular.

import { createClient } from '@supabase/supabase-js';
import { willkommenSenden } from './_lead-willkommen-mail.js';
import { wartelisteFuer, LISTE_CLUB_INTERESSE } from './_brevo.js';
import { rahmen, titel, kicker, absatz, knopf } from './_mail-design.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'BREVO_API_KEY fehlt' });

  const b = req.body || {};
  const name = String(b.name || '').trim().slice(0, 120);
  const email = String(b.email || '').trim().toLowerCase().slice(0, 160);
  const whatsapp = String(b.whatsapp || '').trim().slice(0, 60);
  const tarif = String(b.tarif || '').trim().slice(0, 40);
  const niveau = String(b.niveau || '').trim().slice(0, 20);
  const schwierigkeiten = String(b.schwierigkeiten || '').trim().slice(0, 2000);
  const mehr = String(b.mehr || '').trim().slice(0, 2000);

  /* Der Newsletter-Kasten auf der Startseite fragt nur die Adresse ab —
     einen Namen zu verlangen kostet dort mehr Eintragungen, als er wert
     ist. Fuer die Warteliste bleibt der Name Pflicht wie bisher. */
  const qRoh = String(b.quelle || '').trim().toLowerCase();
  const quelle = qRoh === 'newsletter' ? 'newsletter' : qRoh === 'linkseite' ? 'linkseite'
    : qRoh === 'linkseite-club' ? 'linkseite-club' : 'warteliste';
  /* CLUB-Interesse von der Link-Seite: E-Mail vor der Kasse (siehe _brevo.js). */
  const clubKasse = quelle === 'linkseite-club';
  const nurMail = quelle === 'newsletter';

  /* 16.12.2026: Wartelisten der Link-Seite. Jedes Angebot hat seine
     eigene Brevo-Liste; dazu halten wir fest, wofuer sich die Person
     interessiert (INTERESSE) und woher sie kam (HERKUNFT, z. B. instagram). */
  const ausLinkseite = quelle === 'linkseite';
  const angebot = ausLinkseite ? wartelisteFuer(b.angebot || tarif) : null;
  const herkunft = String(b.herkunft || '').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 40) || 'direkt';
  if (ausLinkseite && !angebot) return res.status(400).json({ ok: false, error: 'angebot_unbekannt' });

  if ((!name && !nurMail) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'bad_request' });
  }

  // 1) In die Lead-Liste schreiben (erscheint im Admin-Bereich unter Leads)
  let gespeichert = false, willkommen = false;
  let sbGlobal = null;
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
      sbGlobal = sb;
      const { error } = await sb.from('leads').insert({
        name, email, whatsapp: whatsapp || null, tarif: tarif || null, niveau: niveau || null,
        schwierigkeiten: schwierigkeiten || null, mehr: mehr || null, quelle,
      });
      gespeichert = !error;
      /* Und sofort die Willkommensmail: frueher lag ein neuer Lead so
         lange still, bis jemand Zeit hatte. Scheitert sie hier, holt
         api/lead-willkommen.js sie nach — der Eintrag in der Liste darf
         davon nie abhaengen. */
      /* 09.12.2026: Newsletter-Anmeldungen bekommen keine Sprechclub-Willkommensmail. */
      /* 16.12.2026: Link-Seite (Buch, Retreat …) auch nicht – das ist keine Sprechclub-Anfrage. */
      /* clubKasse auch nicht: die Person ist gerade auf dem Weg zur Kasse –
         eine „Danke fuer dein Interesse“-Mail kaeme mitten in den Kauf. */
      if (!nurMail && !ausLinkseite && !clubKasse) try { const r = await willkommenSenden(sb, { name, email }); willkommen = !!(r && r.ok); }
      catch (e) { willkommen = false; }
    } catch (e) { gespeichert = false; }
  }

  // 2) Sofort als Kontakt in Brevo anlegen bzw. aktualisieren, damit die Person
  //    ab der Sekunde E-Mails bekommen kann. Scheitert das, laeuft der Rest weiter.
  let inBrevo = false;
  try {
    /* Ohne gesetzte Einstellung blieb diese Liste leer und der Kontakt
       landete in Brevo ohne Liste — vorhanden, aber von keiner Kampagne
       erreichbar. 14 = "Sprechclub Interessenten", 10 = Newsletter. */
    const LISTE_WARTELISTE = 14;
    const LISTE_NEWSLETTER = 10;
    const listen = [];
    if (nurMail) listen.push(Number(process.env.BREVO_NEWSLETTER_LIST_ID || LISTE_NEWSLETTER));
    else if (ausLinkseite) listen.push(angebot.liste);
    else if (clubKasse) listen.push(LISTE_CLUB_INTERESSE, Number(process.env.BREVO_WAITLIST_LIST_ID || process.env.BREVO_LIST_ID || LISTE_WARTELISTE));
    else listen.push(Number(process.env.BREVO_WAITLIST_LIST_ID || process.env.BREVO_LIST_ID || LISTE_WARTELISTE));
    // Ohne Namen nimmt Brevo den Teil vor dem @ — besser als ein leeres Feld.
    const vorname = (name.split(/\s+/)[0] || name) || email.split('@')[0];
    const r = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        updateEnabled: true,
        attributes: Object.assign(
          { VORNAME: vorname, NAME: name || vorname, QUELLE: quelle },
          niveau ? { NIVEAU: niveau } : {},
          tarif ? { TARIF: tarif } : {},
          whatsapp ? { WHATSAPP: whatsapp } : {},
          ausLinkseite ? { INTERESSE: angebot.titel, HERKUNFT: herkunft } : {},
          clubKasse ? { INTERESSE: 'deutschoderwas CLUB', HERKUNFT: herkunft } : {}
        ),
        listIds: listen.length ? listen : undefined,
      }),
    });
    inBrevo = r.ok || r.status === 204;
  } catch (e) { inBrevo = false; }

  /* Festhalten, ob Brevo die Adresse wirklich hat. Ohne diese Zeile wusste
     niemand, ob der Versuch oben geklappt hat — und eine Adresse, die Brevo
     gerade nicht annahm, lag fuer immer nur bei uns. Bleibt brevo_at leer,
     holt api/leads-nach-brevo.js sie taeglich nach. */
  if (inBrevo && sbGlobal) {
    try {
      await sbGlobal.from('leads')
        .update({ brevo_at: new Date().toISOString() })
        .ilike('email', email).is('brevo_at', null);
    } catch (e) { /* nicht schlimm, der Nachholer findet sie wieder */ }
  }

  const istPlus = /plus/i.test(tarif);
  const betreff = istPlus
    ? `👑 PREMIUM PLUS · Warteliste: ${name}`
    : clubKasse
      ? `🛒 CLUB – auf dem Weg zur Kasse: ${name} (über ${herkunft})`
      : ausLinkseite
      ? `🔔 Warteliste ${angebot.titel}: ${name} (über ${herkunft})`
      : `🔔 Warteliste: ${name}${tarif ? ' · ' + tarif : ''}`;

  let ok = false;
  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas · Warteliste', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email: process.env.ADMIN_EMAIL || 'deutschoderwas@gmail.com', name: 'Julia' }],
        replyTo: { email, name: name || undefined },
        subject: betreff,
        htmlContent: wartelisteMail({ name, email, whatsapp, tarif, niveau, schwierigkeiten, mehr, istPlus }),
      }),
    });
    ok = r.ok;
  } catch (e) { ok = false; }

  return res.status(200).json({ ok, gespeichert, inBrevo });
}

/* 16.12.2026: interne Mail an Julia im schlichten Newsletter-Design (api/_mail-design.js). */
function wartelisteMail({ name, email, whatsapp, tarif, niveau, schwierigkeiten, mehr, istPlus }) {
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
  const nl = (s) => esc(s).replace(/\n/g, '<br>');
  const row = (label, val) => val ? absatz(`<b>${label}:</b><br>${nl(val)}`) : '';
  const plusHinweis = istPlus
    ? absatz('<b>👑 Interesse an Premium Plus — nur wenige Plätze. Melde dich zuerst bei dieser Person.</b>')
    : '';
  return rahmen({
    vorschau: `${name} steht auf der Warteliste`,
    grund: `Antworten geht direkt an ${email} · deutschoderwas-club.de`,
    inhalt: kicker('deutschoderwas club · Warteliste')
      + titel(`🎉 ${name} steht auf der Warteliste`)
      + plusHinweis
      + row('Interesse', tarif)
      + row('Niveau', niveau)
      + row('E-Mail', email)
      + row('WhatsApp', whatsapp)
      + row('Wo hakt es noch?', schwierigkeiten)
      + row('Fragen', mehr)
      + knopf('✉️ Direkt antworten', `mailto:${email}`),
  });
}
