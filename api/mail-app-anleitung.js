// Schickt allen aktiven Mitgliedern die Anleitung, wie sie die App auf den
// Startbildschirm legen — mit Bildern, in drei Schritten je Handytyp.
//
// Wird NICHT automatisch ausgeloest. Jemand muss sie aufrufen:
//
//   POST /api/mail-app-anleitung          + Authorization: Bearer <Admin-Token>
//   Body { test: true }                   -> nur an die eigene Adresse
//   Body { }                              -> an alle aktiven Mitglieder
//
// Verschickt wird ueber Brevo, wie die anderen Mails auch. Wer
// profiles.email_optout gesetzt hat, bekommt nichts. Gesendet wird in
// Haeppchen zu 50, damit Brevo nicht abriegelt.
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, absatz, karte, knopf, gruss, FARBE } from './_mail-design.js';

const SITE = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';

function esc(s) {
  return String(s == null ? '' : s).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
}

/* Eine E-Mail ist kein Browser: Tabellen statt Flexbox, Stile direkt am
   Element, Bilder als volle Adresse. Was hier steht, muss auch in einem
   zwanzig Jahre alten Postfach lesbar bleiben.
   16.12.2026: im schlichten Newsletter-Design (api/_mail-design.js) —
   keine Kaesten mit schwarzer Kontur mehr, Texte unveraendert. */
function schritt(nr, ueberschrift, text, bild, alt) {
  return absatz(`<b>${nr}. ${esc(ueberschrift)}</b><br>${text}`, 'margin-bottom:10px') +
    `<p style="margin:0 0 24px 0"><img src="${SITE}/bilder/app-anleitung/${bild}.png" width="540" alt="${esc(alt)}"
             style="display:block;width:100%;max-width:540px;height:auto;border:0"></p>`;
}

function mailHtml(name) {
  const hallo = name ? `Hallo ${esc(name)},` : 'Hallo,';
  const zwischentitel = (t) => absatz(`<b>${t}</b>`, 'font-size:20px;margin:28px 0 4px 0');
  const hinweis = (t) => absatz(t, `font-size:15px;color:${FARBE.grau}`);
  return rahmen({
    vorschau: 'Drei Schritte, einmal gemacht.',
    titelTag: 'Die App auf den Startbildschirm',
    inhalt:
      titel('Deutsch üben mit einem Tipp') +
      absatz(`${hallo}<br><br>
    kennst du das? Du hast zehn Minuten Zeit und willst kurz üben — und
    tippst erst einmal die halbe Adresse ins Handy. Bis du drin bist, ist
    die Hälfte der Zeit weg.<br><br>
    Das geht auch anders. Dein Handy kann sich deutschoderwas als Symbol
    auf den Startbildschirm legen — <b>drei Schritte, einmal gemacht</b>.`) +
      karte(`<b>Was sich dadurch ändert</b><br>
    Kein App Store, kein Download, kein Speicherplatz — dein Handy macht das selbst.
    Danach öffnest du es wie jede andere App: ganzer Bildschirm, keine Adressleiste,
    und angemeldet bleibst du auch. Alles andere ist genau so, wie du es kennst.`) +

      zwischentitel('📱 Auf dem iPhone') +
      hinweis('Wichtig: Das geht nur mit <b>Safari</b>, nicht mit Chrome.') +
      schritt(1, 'Seite in Safari öffnen',
        'Geh auf <b>deutschoderwas-club.de</b> und melde dich an. Tipp unten in der Leiste auf das Teilen-Symbol — das Viereck mit dem Pfeil nach oben.',
        'ios-1', 'Safari mit der geöffneten Seite, das Teilen-Symbol unten ist rot markiert') +
      schritt(2, '„Zum Home-Bildschirm“ wählen',
        'Es geht ein Fenster auf. Wisch ein Stück nach unten, bis du <b>Zum Home-Bildschirm</b> siehst, und tipp darauf. Oben rechts dann auf <b>Hinzufügen</b>.',
        'ios-2', 'Das Teilen-Fenster mit dem markierten Eintrag „Zum Home-Bildschirm“') +
      schritt(3, 'Fertig',
        'Das Symbol liegt jetzt bei deinen anderen Apps. Ein Tipp — und du bist drin.',
        'ios-3', 'Der Startbildschirm mit dem neuen Symbol') +

      zwischentitel('🤖 Auf Android') +
      hinweis('Am einfachsten mit <b>Chrome</b>.') +
      schritt(1, 'Seite in Chrome öffnen',
        'Geh auf <b>deutschoderwas-club.de</b> und melde dich an. Tipp oben rechts auf die <b>drei Punkte</b>.',
        'android-1', 'Chrome mit der geöffneten Seite, das Menü ist rot markiert') +
      schritt(2, '„App installieren“ wählen',
        'Im Menü steht <b>App installieren</b> — bei manchen Handys heißt es <b>Zum Startbildschirm zufügen</b>. Beides ist dasselbe.',
        'android-2', 'Das Chrome-Menü mit dem markierten Eintrag „App installieren“') +
      schritt(3, 'Fertig',
        'Das Symbol liegt jetzt auf deinem Startbildschirm. Ein Tipp — und du bist drin.',
        'android-3', 'Der Startbildschirm mit dem neuen Symbol') +

      karte(`💡 Du findest den Eintrag nicht? Dann bist du vermutlich nicht in Safari
    beziehungsweise nicht in Chrome. Öffne die Seite dort noch einmal — dann ist er da.`) +
      knopf('Anleitung im Browser öffnen →', `${SITE}/app-installieren.html`) +
      gruss(),
    grund: 'Du bekommst diese Mail, weil du Mitglied bei deutschoderwas bist. Wenn du keine Mails mehr möchtest, antworte einfach kurz — dann trage ich dich aus.',
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(500).json({ error: 'BREVO_API_KEY fehlt' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'unauthorized' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const { data: { user }, error: uerr } = await sb.auth.getUser(token);
  if (uerr || !user) return res.status(401).json({ error: 'unauthorized' });

  const { data: ich } = await sb.from('profiles').select('name,email,is_admin').eq('id', user.id).maybeSingle();
  if (!ich?.is_admin) return res.status(403).json({ error: 'nur_admin' });

  const nurTest = !!(req.body && req.body.test);

  let leute;
  if (nurTest) {
    leute = [{ name: ich.name, email: ich.email || user.email }];
  } else {
    const { data } = await sb.from('profiles')
      .select('name,email,email_optout').eq('status', 'aktiv');
    leute = (data || []).filter(p => p.email && !p.email_optout);
  }
  if (!leute.length) return res.status(200).json({ ok: true, verschickt: 0, grund: 'niemand uebrig' });

  const absender = { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' };
  const betreff = 'Leg dir die App auf den Startbildschirm — in 3 Schritten';

  let verschickt = 0;
  const fehler = [];
  for (let i = 0; i < leute.length; i += 50) {
    const teil = leute.slice(i, i + 50);
    /* Einzeln adressiert, damit oben "Hallo <Name>" steht und niemand
       die Adressen der anderen sieht. */
    const ergebnisse = await Promise.all(teil.map(async p => {
      const r = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: absender,
          to: [{ email: p.email, name: p.name || undefined }],
          subject: betreff,
          htmlContent: mailHtml(p.name)
        })
      });
      return r.ok ? true : (fehler.push(p.email + ': ' + r.status), false);
    }));
    verschickt += ergebnisse.filter(Boolean).length;
  }

  return res.status(200).json({ ok: true, verschickt, empfaenger: leute.length, fehler: fehler.slice(0, 10) });
}

export { mailHtml };
