// Vokabel-Erinnerung per E-Mail (Brevo).
//
// Zielgruppe: Schüler, die schon Vokabeln gesammelt haben, aber seit
//   mindestens zwei Tagen nicht mehr geübt haben. Zwei Tage heißt:
//   gestern war nichts und vorgestern auch nicht — nach einem einzelnen
//   freien Tag schreiben wir noch nicht, das wäre Nörgeln.
//
// Woher die Daten kommen (beides schreibt der Vokabeltrainer,
// vokabeln.js, nach jeder Runde):
//   vokabel_tag     user_id, datum, geschafft  → wann zuletzt geübt
//   vokabel_status  user_id, vok_id, faellig_am → was heute dran wäre
//
// Die vok_id endet auf das Wort selbst ("ws|essen|das Rezept"), daraus
// entstehen die drei Beispielwörter in der Mail.
//
// Wird täglich getriggert (Supabase pg_cron → pg_net POST auf diese Route).
// email_log (kind:'vokabel') verhindert Nachrichtenflut: höchstens eine
// Mail alle fünf Tage pro Schüler.
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, absatz, karte, knopf, gruss, FARBE } from './_mail-design.js';

const PAUSE_TAGE   = 2;   // ab so vielen Tagen ohne Üben schreiben wir
const SPERRE_TAGE  = 5;   // so lange danach nicht wieder
const INACTIVE_STATUS = ['pause', 'urlaub', 'beendet'];

export default async function handler(req, res) {
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok:false, skipped:'BREVO_API_KEY fehlt' });
  const sb   = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const url  = `${site}/konto.html#vokabeln`;

  const heute   = new Date();
  const tagText = (d) => d.toISOString().slice(0, 10);
  const grenze  = new Date(heute.getTime() - PAUSE_TAGE * 864e5);   // letzter erlaubter Lerntag
  const sperre  = new Date(heute.getTime() - SPERRE_TAGE * 864e5).toISOString();

  // 1. Wer hat überhaupt schon Vokabeln? Und wann war der letzte Lerntag?
  const { data: tage } = await sb.from('vokabel_tag').select('user_id,datum');
  if (!tage || !tage.length) return res.status(200).json({ ok:true, sent:0, grund:'niemand übt' });

  const letzter = new Map();
  for (const t of tage) {
    const alt = letzter.get(t.user_id);
    if (!alt || t.datum > alt) letzter.set(t.user_id, t.datum);
  }

  // 2. Nur die mit echter Pause
  const pausiert = [...letzter.entries()]
    .filter(([, datum]) => datum <= tagText(grenze))
    .map(([id]) => id);
  if (!pausiert.length) return res.status(200).json({ ok:true, sent:0 });

  // 3. Profile prüfen: kein Opt-out, kein Team, nicht pausiert
  const { data: profs } = await sb.from('profiles')
    .select('id,name,email,email_optout,is_admin,is_teacher,status')
    .in('id', pausiert)
    .eq('email_optout', false).eq('is_admin', false).eq('is_teacher', false);
  let ziele = (profs || []).filter(p => p.email && !INACTIVE_STATUS.includes(p.status));
  if (!ziele.length) return res.status(200).json({ ok:true, sent:0 });

  // 4. Wer hat gerade erst eine solche Mail bekommen? -> raus
  const ids = ziele.map(z => z.id);
  const { data: schonGemailt } = await sb.from('email_log')
    .select('user_id').eq('kind', 'vokabel').gte('sent_at', sperre).in('user_id', ids);
  const gesperrt = new Set((schonGemailt || []).map(r => r.user_id));
  ziele = ziele.filter(p => !gesperrt.has(p.id));
  if (!ziele.length) return res.status(200).json({ ok:true, sent:0 });

  // 5. Was ist bei wem fällig?
  const { data: stat } = await sb.from('vokabel_status')
    .select('user_id,vok_id,faellig_am,stufe')
    .in('user_id', ziele.map(z => z.id))
    .lte('faellig_am', tagText(heute));

  const faellig = new Map();
  for (const s of stat || []) {
    if (!faellig.has(s.user_id)) faellig.set(s.user_id, []);
    faellig.get(s.user_id).push(s.vok_id);
  }

  let sent = 0, errors = 0;
  for (const p of ziele) {
    const woerter = faellig.get(p.id) || [];
    if (!woerter.length) continue;                     // nichts fällig → kein Grund zu schreiben

    const { error: logErr } = await sb.from('email_log')
      .insert({ kind:'vokabel', ref:p.id, user_id:p.id });
    if (logErr) continue;                              // schon protokolliert

    const vorname = (p.name || '').split(' ')[0] || 'du';
    const tage    = tageSeit(letzter.get(p.id));
    const proben  = woerter.slice(0, 3).map(wortAus).filter(Boolean);

    const html = vokabelMail({ vorname, anzahl: woerter.length, tage, proben, url, site });

    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type':'application/json' },
      body: JSON.stringify({
        sender:  { name:'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name:'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email: p.email, name: p.name || undefined }],
        subject: `${woerter.length} Wörter warten auf dich 🃏`,
        htmlContent: html,
      }),
    });
    if (r.ok) sent++;
    else { errors++; await sb.from('email_log').delete().eq('kind','vokabel').eq('ref', p.id); }
  }
  return res.status(200).json({ ok:true, sent, errors });
}

function tageSeit(datum) {
  if (!datum) return 2;
  const d = Math.round((Date.now() - new Date(datum + 'T00:00:00Z').getTime()) / 864e5);
  return Math.max(2, d);
}
// "ws|essen|das Rezept" -> "das Rezept"
function wortAus(vokId) {
  const teile = String(vokId || '').split('|');
  const w = teile[teile.length - 1];
  return (w && w.length < 40) ? w : null;
}

// 16.12.2026: schlichtes Newsletter-Design (api/_mail-design.js) – Inhalt wie vorher.
function vokabelMail({ vorname, anzahl, tage, proben, url, site }) {
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, (c) => ({ '<':'&lt;','>':'&gt;','&':'&amp;' }[c]));
  const karten = proben.map(w => `<b>${esc(w)}</b>`).join(' &nbsp;·&nbsp; ');

  return rahmen({
    vorschau: 'Deine Wörter verblassen gerade – zehn Minuten reichen, um sie zu behalten.',
    inhalt: titel(`🃏 ${anzahl} Wörter warten auf dich`)
      + absatz(`Hallo ${esc(vorname)},`)
      + absatz(`seit <b>${tage} Tagen</b> warst du nicht mehr bei deinen Vokabeln. Das ist nicht schlimm – aber genau jetzt fangen Wörter an zu verblassen. Deshalb melde ich mich.`)
      + (proben.length ? absatz(`${karten}<br><span style="font-size:15px;color:${FARBE.grau}">… und ${Math.max(0, anzahl - proben.length)} weitere</span>`) : '')
      + karte('<b>Zehn Minuten reichen.</b><br>Acht Wörter aus einem Thema, mit Bild, Ton und Beispielsatz – danach sitzen sie wieder.')
      + knopf('🃏 Jetzt wiederholen', url)
      + absatz('Und wenn heute keine Zeit ist: auch drei Wörter sind besser als keins. 💛')
      + gruss(),
  });
}
