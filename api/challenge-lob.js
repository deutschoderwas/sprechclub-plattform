// Lob-Nachricht nach dem Unterricht — nur für Challenger.
// Wird von admin.html aufgerufen, sobald die Anwesenheit auf "da" gesetzt wird.
// POST { class_id, user_id } + Authorization: Bearer <Access-Token der Lehrkraft>
// Schickt eine E-Mail im Marken-Design UND legt die Nachricht ins Postfach
// auf der Plattform. email_log (kind:'challenge_lob') verhindert Doppelversand.
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, absatz, karte, etikett, knopf, gruss, FARBE } from './_mail-design.js';

const FMT = new Intl.DateTimeFormat('de-DE', { timeZone:'Europe/Berlin', weekday:'long', day:'numeric', month:'long' });

// Abwechselnde Formulierungen, damit es nicht nach Maschine klingt.
const LOB = [
  { kopf:'Das war stark!',        text:'Du warst heute im Unterricht — und hast gesprochen. Genau darum geht es in diesen acht Wochen. Sei stolz auf dich.' },
  { kopf:'Wieder eine geschafft!', text:'Du hast dir die Zeit genommen und bist gekommen. Das ist der Teil, den die meisten auslassen. Du nicht.' },
  { kopf:'Stark durchgezogen!',   text:'Reden lernt man nur durch Reden — und du hast es heute wieder getan. Das zahlt sich aus, auch wenn du es noch nicht merkst.' },
  { kopf:'Weiter so!',            text:'Jede Stunde bringt dich näher an den Moment, in dem Deutsch einfach aus dir herauskommt. Heute warst du wieder dran.' },
  { kopf:'Respekt!',              text:'Sprechen kostet Überwindung, jedes Mal. Du hast sie heute aufgebracht — darauf kannst du wirklich stolz sein.' }
];

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error:'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok:false, skipped:'BREVO_API_KEY fehlt' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const { class_id, user_id } = req.body || {};
  if (!token || !class_id || !user_id) return res.status(400).json({ error:'bad_request' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  // Nur Lehrkraft oder Admin darf das auslösen
  const { data:{ user }, error:uerr } = await sb.auth.getUser(token);
  if (uerr || !user) return res.status(401).json({ error:'unauthorized' });
  const { data:me } = await sb.from('profiles').select('is_admin,is_teacher').eq('id', user.id).maybeSingle();
  if (!me || (!me.is_admin && !me.is_teacher)) return res.status(403).json({ error:'not_allowed' });

  // Nur Challenger, und nur wenn sie wirklich da waren
  const { data:prof } = await sb.from('profiles')
    .select('name,email,email_optout,is_challenger').eq('id', user_id).maybeSingle();
  if (!prof || !prof.is_challenger) return res.status(200).json({ ok:true, skipped:'kein Challenger' });

  const { data:bk } = await sb.from('bookings')
    .select('attendance').eq('class_id', class_id).eq('user_id', user_id).maybeSingle();
  if (!bk || bk.attendance !== 'present') return res.status(200).json({ ok:true, skipped:'nicht anwesend' });

  // Nicht zweimal für dieselbe Stunde
  const ref = `${class_id}:${user_id}`;
  const { error:logErr } = await sb.from('email_log')
    .insert({ kind:'challenge_lob', ref, user_id });
  if (logErr) return res.status(200).json({ ok:true, already_sent:true });

  const { data:cls } = await sb.from('classes').select('title,level,topic,starts_at').eq('id', class_id).single();
  const vorname = (prof.name || '').split(' ')[0] || 'du';
  const wann = cls ? FMT.format(new Date(cls.starts_at)) : '';
  // Variante stabil aus der Stunden-Kennung ableiten -> gleiche Stunde, gleicher Text
  const idx = Math.abs([...String(class_id)].reduce((a,c)=>a+c.charCodeAt(0),0)) % LOB.length;
  const lob = LOB[idx];

  // Nachricht ins Postfach auf der Plattform
  const postfach = `${lob.kopf} ${lob.text}${cls ? `\n\n(${cls.title} — ${wann})` : ''}`;
  try { await sb.from('messages').insert({ user_id, sender:'teacher', body: postfach }); } catch (e) {}

  if (!prof.email || prof.email_optout) return res.status(200).json({ ok:true, nur_postfach:true });

  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const html = lobEmail({ vorname, lob, cls, wann, site });

  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method:'POST',
    headers:{ 'api-key':process.env.BREVO_API_KEY, 'Content-Type':'application/json' },
    body: JSON.stringify({
      sender:{ name:'Julia | deutschoderwas', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
      to:[{ email: prof.email, name: prof.name || undefined }],
      subject: `🏆 ${lob.kopf} — deine Challenge-Stunde`,
      htmlContent: html,
    }),
  });
  if (!r.ok) {
    await sb.from('email_log').delete().eq('kind','challenge_lob').eq('ref', ref);
    return res.status(200).json({ ok:false, brevo:r.status });
  }
  return res.status(200).json({ ok:true });
}

// 16.12.2026: schlichtes Newsletter-Design (api/_mail-design.js) – Inhalt wie vorher.
function lobEmail({ vorname, lob, cls, wann, site }) {
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, (c) => ({ '<':'&lt;','>':'&gt;','&':'&amp;' }[c]));
  const stunde = cls ? karte(
    etikett('🏆 8-Wochen-Challenge') + '<br>'
    + `<b>${esc(cls.title)}</b><br>`
    + `<span style="font-size:15px;color:${FARBE.grau}">${esc(cls.level || '')}${cls.topic ? ' · '+esc(cls.topic) : ''}</span><br>`
    + `🗓️ ${esc(wann)}`) : '';

  return rahmen({
    vorschau: `${lob.kopf} Du warst heute im Unterricht. 🏆`,
    inhalt: titel(`🏆 ${lob.kopf}`)
      + absatz(`Hallo ${esc(vorname)},`)
      + absatz(esc(lob.text))
      + stunde
      + knopf('📋 Nächste Stunde buchen', `${site}/schuelerbereich`)
      + absatz('Die Nachbereitung zur Stunde findest du in deinem Schülerbereich. Und wenn du zwischendurch üben willst: der Vokabeltrainer wartet.', `color:${FARBE.grau};font-size:15px`)
      + absatz('Bis zur nächsten Stunde!')
      + gruss(),
  });
}
