// ============================================================
//  /api/notify-message — die Nachricht aus dem Admin als E-Mail
//
//  Julia, 3.11.2026: "Ich moechte, dass die Mail die ich schicke ganz
//  normal direkt an die Email geschickt wird ohne dass sie irgendwo
//  hin druecken muessen."
//
//  Bis dahin ging hier eine Benachrichtigung raus: "Julia hat dir eine
//  Nachricht geschrieben", die ersten 300 Zeichen als Vorschau und ein
//  Knopf "Nachricht oeffnen". Wer die Mail las, hatte den Text also
//  nur halb und musste sich einloggen, um den Rest zu sehen.
//
//  Jetzt steht der ganze Text in der Mail. Kein Knopf, keine
//  Vorschau, kein Umweg — eine Mail wie jede andere. Im Schuelerbereich
//  steht die Nachricht weiterhin auch (das macht admin.html, bevor es
//  hierher ruft), aber niemand MUSS mehr dorthin.
//
//  POST { user_ids:[...], text, betreff? } + Authorization: Bearer <Admin-Token>
//  'preview' wird weiter angenommen und wie 'text' behandelt, damit
//  aeltere Aufrufe nicht ins Leere laufen.
// ============================================================
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, kicker, absatz, gruss, esc, FARBE } from './_mail-design.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok:false, skipped:'BREVO_API_KEY fehlt' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const koerper = req.body || {};
  /* 'text' ist der ganze Text. 'preview' hiess dasselbe Feld frueher,
     als nur ein Ausschnitt verschickt wurde. */
  const text = String(koerper.text || koerper.preview || '').trim();
  const user_ids = koerper.user_ids;
  if (!token || !Array.isArray(user_ids) || !user_ids.length || !text)
    return res.status(400).json({ error: 'bad_request' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  // Nur Admin darf Massen-Mails ausloesen
  const { data: { user }, error: uerr } = await sb.auth.getUser(token);
  if (uerr || !user) return res.status(401).json({ error: 'unauthorized' });
  const { data: me } = await sb.from('profiles').select('is_admin').eq('id', user.id).maybeSingle();
  if (!me || !me.is_admin) return res.status(403).json({ error: 'not_admin' });

  const { data: recipients } = await sb.from('profiles')
    .select('name,email,email_optout').in('id', user_ids);
  const list = (recipients || []).filter(r => r.email && !r.email_optout);
  if (!list.length) return res.status(200).json({ ok:true, sent:0 });

  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const sender = { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' };

  /* Betreff: was Julia eintippt. Schreibt sie keinen, nehmen wir die
     erste Zeile ihres Textes — die sagt immer noch mehr als "Neue
     Nachricht". Erst wenn auch die fehlt, greift der feste Satz. */
  const ersteZeile = text.split('\n').map(z => z.trim()).find(Boolean) || '';
  const betreff = String(koerper.betreff || '').trim()
    || (ersteZeile.length > 68 ? ersteZeile.slice(0, 65).trim() + '\u2026' : ersteZeile)
    || 'Nachricht vom deutschoderwas club';

  const results = await Promise.all(list.map(r => {
    const vorname = (r.name || '').split(' ')[0] || 'du';
    const html = messageEmail({ vorname, text, site });
    return fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender,
        to: [{ email: r.email, name: r.name || undefined }],
        subject: betreff,
        htmlContent: html,
      }),
    }).then(x => x.ok).catch(() => false);
  }));
  const sent = results.filter(Boolean).length;

  /* Julia, 3.11.2026: "Schick mir auch bitte eine Benachrichtigung wenn
     ich eine Mail von der Plattform verschicke auf meine Email und mir
     eine Kopie." Also eine Mail an Julia: was raus ging, an wen, und
     der Text so, wie ihn die Leute sehen.
     Sie geht NACH dem Versand raus und ihr Scheitern aendert nichts am
     Ergebnis - sonst stuende im Admin "nicht gesendet", obwohl alle
     Mails unterwegs sind. */
  try { await kopieAnJulia({ betreff, text, list, sent, site }); } catch (e) {}

  return res.status(200).json({ ok: true, sent, total: list.length, betreff });
}

async function kopieAnJulia({ betreff, text, list, sent, site }) {
  const an = process.env.JULIA_EMAIL || 'deutschoderwas@gmail.com';
  /* Bei drei Leuten will man die Namen sehen, bei hundert nicht. */
  const namen = list.map(r => (r.name || r.email)).filter(Boolean);
  const zeigen = namen.slice(0, 25);
  const empfaenger = esc(zeigen.join(', ')) + (namen.length > zeigen.length ? ' und ' + (namen.length - zeigen.length) + ' weitere' : '');

  /* Die Mail, wie die Lernenden sie sehen: nur der Inhalt, damit
     Logo und Fuss nicht doppelt erscheinen. */
  const koerper = messageInhalt({ vorname: '[Vorname]', text });

  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher. */
  const html = rahmen({
    vorschau: 'Kopie: ' + betreff,
    inhalt: kicker('Kopie f\u00fcr dich') + titel(betreff)
      + absatz(`Verschickt an <b>${sent}</b> von ${list.length} ${list.length === 1 ? 'Person' : 'Personen'}.<br>`
        + `<span style="color:${FARBE.grau}">${empfaenger}</span>`
        + (sent < list.length ? `<br><b style="color:${FARBE.rot}">Achtung: ` + (list.length - sent) + ' Mail(s) konnten nicht zugestellt werden.</b>' : ''))
      + absatz('So sieht die Mail bei den Lernenden aus \u2014 statt [Vorname] steht dort ihr Name:', `font-size:15px;color:${FARBE.grau}`)
      + `<div style="border-top:1px solid ${FARBE.linie};padding-top:16px">${koerper}</div>`,
  });

  await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
      to: [{ email: an, name: 'Julia' }],
      subject: '\uD83D\uDCEC Kopie: ' + betreff + ' (an ' + sent + ')',
      htmlContent: html,
    }),
  });
}

function messageEmail({ vorname, text, site }) {
  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher.
     Leerzeilen trennen Absaetze, einfache Zeilenumbrueche bleiben
     Umbrueche — so sieht die Mail aus wie das, was Julia getippt hat. */
  return rahmen({
    vorschau: String(text || '').replace(/\s+/g, ' ').trim().slice(0, 120),
    inhalt: messageInhalt({ vorname, text }),
  });
}

function messageInhalt({ vorname, text }) {
  const absaetze = esc(text).split(/\n\s*\n/).map(a => a.trim()).filter(Boolean)
    .map(a => absatz(a.replace(/\n/g, '<br>'))).join('');
  return absatz(`Hallo ${esc(vorname)},`)
    + absaetze
    + absatz('Wir lesen alle Nachrichten und beantworten sie.')
    + gruss();
}
