// Eine Chat-Nachricht zusätzlich als E-Mail an alle Mitglieder.
//
// Julia schreibt im Chat und setzt vor dem Senden den Haken
// "auch per Mail". Dann geht dieselbe Nachricht als Mail raus, mit
// einem Knopf, der direkt in den Kanal führt — wer eingeloggt ist,
// landet dort und kann sofort antworten.
//
// POST { message_id } + Authorization: Bearer <Access-Token>
// Nur Admin oder Lehrkraft. email_log (kind:'chat_broadcast') sorgt
// dafür, dass dieselbe Nachricht nie zweimal verschickt wird.
import { createClient } from '@supabase/supabase-js';
import { rahmen, kicker, absatz, karte, knopf, esc, FARBE } from './_mail-design.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'BREVO_API_KEY fehlt' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const { message_id } = req.body || {};
  if (!token || !message_id) return res.status(400).json({ error: 'bad_request' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  const { data: { user }, error: uerr } = await sb.auth.getUser(token);
  if (uerr || !user) return res.status(401).json({ error: 'unauthorized' });

  const { data: me } = await sb.from('profiles').select('is_admin,is_teacher,name').eq('id', user.id).maybeSingle();
  if (!me || (!me.is_admin && !me.is_teacher)) return res.status(403).json({ error: 'not_allowed' });

  // Dieselbe Nachricht nie zweimal verschicken.
  const { error: logErr } = await sb.from('email_log')
    .insert({ kind: 'chat_broadcast', ref: String(message_id), user_id: user.id });
  if (logErr) return res.status(200).json({ ok: true, already_sent: true });

  const { data: msg } = await sb.from('community_messages')
    .select('id,channel,kind,body,author_name,created_at,deleted_at').eq('id', message_id).maybeSingle();
  if (!msg || msg.deleted_at) return res.status(404).json({ error: 'message_not_found' });

  const { data: ch } = await sb.from('community_channels')
    .select('slug,name,emoji').eq('slug', msg.channel).maybeSingle();

  // Empfänger: alle, die den Chat auch wirklich sehen dürfen —
  // laufende Mitgliedschaft, Guthaben oder gültiger Pass. Wer Mails
  // abbestellt hat (email_optout) oder die Chat-Mails einzeln
  // abgeschaltet hat (chat_mail_aus), bekommt nichts.
  const { data: alle } = await sb.from('profiles')
    .select('id,email,name,tier,status,credits,pass_until,email_optout,chat_mail_aus').limit(5000);

  const jetzt = Date.now();
  const empfaenger = (alle || []).filter((p) => {
    if (!p.email || !/@/.test(p.email)) return false;
    if (p.email_optout === true || p.chat_mail_aus === true) return false;
    if (p.id === user.id) return false;                       // sich selbst nicht
    const st = String(p.status || '').toLowerCase();
    if (st === 'archiv' || st === 'beendet') return false;
    const abo = ['community', 'premium', 'premium_plus'].indexOf(String(p.tier || '')) >= 0;
    const pass = p.pass_until && Date.parse(p.pass_until) > jetzt;
    return abo || pass || (p.credits || 0) > 0;
  });

  if (!empfaenger.length) return res.status(200).json({ ok: true, empfaenger: 0 });

  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  // Der Knopf fuehrt in den Chat und direkt auf diesen Beitrag.
  const link = `${site}/konto.html?kanal=${encodeURIComponent(msg.channel)}&nachricht=${encodeURIComponent(msg.id)}#chat`;
  const chName = (ch?.emoji ? ch.emoji + ' ' : '') + (ch?.name || msg.channel);
  const wer = msg.author_name || me.name || 'Julia';
  const text = msg.kind === 'text' ? String(msg.body || '') : '📎 Ein Bild oder eine Sprachnachricht';
  const absaetze = esc(text).split(/\n{2,}/).map((p) => p.replace(/\n/g, '<br>'))
    .map((p) => `<p style="margin:0 0 12px">${p}</p>`).join('');

  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher. */
  const html = rahmen({
    vorschau: `${wer} schreibt im Community-Chat (${chName})`,
    grund: 'Du bekommst diese E-Mail als Mitglied im deutschoderwas club. Chat-Mails kannst du in deinem Profil abschalten.',
    inhalt: kicker(`Neu im Community-Chat · ${chName}`)
      + absatz(`<b>${esc(wer)}</b> schreibt:`)
      + karte(absaetze)
      + knopf('Zum Community-Chat →', link)
      + absatz('Ein Klick bringt dich direkt zu dieser Nachricht im Community-Chat — angemeldet kannst du sofort antworten.', `font-size:15px;color:${FARBE.grau}`),
  });

  // Brevo nimmt pro Aufruf bis zu 1000 Versionen; wir gehen in 300er-Schritten,
  // damit eine einzelne schlechte Adresse nicht den ganzen Versand kippt.
  const sender = { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' };
  const betreff = `Neu im Community-Chat: ${chName}`;
  let verschickt = 0, fehler = 0;

  for (let i = 0; i < empfaenger.length; i += 300) {
    const teil = empfaenger.slice(i, i + 300);
    try {
      const r = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender,
          replyTo: { email: process.env.ADMIN_EMAIL || 'deutschoderwas@gmail.com', name: 'Julia' },
          subject: betreff,
          htmlContent: html,
          to: [{ email: teil[0].email, name: teil[0].name || '' }],
          messageVersions: teil.map((p) => ({ to: [{ email: p.email, name: p.name || '' }] })),
        }),
      });
      if (r.ok) verschickt += teil.length; else fehler += teil.length;
    } catch (e) { fehler += teil.length; }
  }

  return res.status(200).json({ ok: true, verschickt, fehler, kanal: msg.channel });
}
