// Admin-Benachrichtigung bei neuen Community-Nachrichten (Brevo).
// Gebündelt: max. EINE Mail pro Kanal und Stunde (Throttle via email_log).
// Wird von community.js nach dem Senden einer Nachricht aufgerufen.
// POST { channel } + Authorization: Bearer <Supabase-Access-Token des Schülers>
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, kicker, absatz, knopf, esc, FARBE } from './_mail-design.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok:false, skipped:'BREVO_API_KEY fehlt' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const { channel } = req.body || {};
  if (!token || !channel) return res.status(400).json({ error: 'bad_request' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  const { data: { user }, error: uerr } = await sb.auth.getUser(token);
  if (uerr || !user) return res.status(401).json({ error: 'unauthorized' });

  // Throttle: ein Eintrag pro Kanal+Stunde. Schlägt der Insert fehl (schon vorhanden),
  // wurde in dieser Stunde bereits gemailt -> nichts tun.
  const hourBucket = new Date().toISOString().slice(0, 13); // z.B. 2026-06-24T10
  const ref = `${channel}:${hourBucket}`;
  const { error: logErr } = await sb.from('email_log').insert({ kind: 'community', ref, user_id: user.id });
  if (logErr) return res.status(200).json({ ok: true, throttled: true });

  // Kontext für die Mail: Kanalname + wie viele neue Nachrichten in der letzten Stunde
  const sinceISO = new Date(Date.now() - 60 * 60000).toISOString();
  const [{ data: ch }, { data: prof }, { count }] = await Promise.all([
    sb.from('community_channels').select('name,emoji').eq('slug', channel).maybeSingle(),
    sb.from('profiles').select('name').eq('id', user.id).maybeSingle(),
    sb.from('community_messages').select('id', { count: 'exact', head: true })
      .eq('channel', channel).is('deleted_at', null).gte('created_at', sinceISO),
  ]);

  const adminEmail = process.env.ADMIN_EMAIL || 'deutschoderwas@gmail.com';
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const chName = (ch?.emoji ? ch.emoji + ' ' : '') + (ch?.name || channel);
  const who = prof?.name || 'Ein Mitglied';
  const n = count || 1;
  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher. */
  const html = rahmen({
    vorschau: `Community: Neues in ${chName}`,
    grund: 'Automatische Benachrichtigung · deutschoderwas-club.de',
    inhalt: kicker('Admin-Info · deutschoderwas club') + titel('💬 Neues in der Community')
      + absatz(`Im Kanal <b>${esc(chName)}</b> ${n > 1 ? `gibt es <b>${n} neue Nachrichten</b>` : `gibt es eine neue Nachricht`} (zuletzt von <b>${esc(who)}</b>).`)
      + absatz('Du bekommst pro Kanal höchstens eine solche Mail pro Stunde.', `font-size:15px;color:${FARBE.grau}`)
      + knopf('💬 Zur Community', `${site}/schuelerbereich`),
  });

  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
      to: [{ email: adminEmail, name: 'Julia' }],
      subject: `💬 Community: Neues in ${chName}`,
      htmlContent: html,
    }),
  });
  if (!r.ok) {
    await sb.from('email_log').delete().eq('kind', 'community').eq('ref', ref);
    return res.status(200).json({ ok: false, brevo: r.status });
  }

  // Mitglieder-E-Mails bei neuen Community-Nachrichten sind DEAKTIVIERT (auf Wunsch):
  // Schüler bekommen KEINE E-Mail mehr, wenn jemand etwas in die Community schreibt.
  // (Nur der Admin/Julia wird oben weiterhin benachrichtigt.)
  return res.status(200).json({ ok: true, membersNotified: 0 });
}

// Mitglieder-Mail (Schüler-Sicht) – 16.12.2026 schlicht wie der Newsletter.
// (Derzeit nicht im Einsatz, siehe oben: Mitglieder-Mails sind deaktiviert.)
function communityMemberMail(chName, who, site) {
  return rahmen({
    vorschau: `Neues in der Community: ${chName}`,
    grund: 'Du bekommst höchstens eine solche Mail pro Kanal und Stunde · deutschoderwas-club.de',
    inhalt: kicker('deutschoderwas club') + titel('💬 Neues in der Community')
      + absatz(`Im Kanal <b>${esc(chName)}</b> gibt es eine neue Nachricht (zuletzt von <b>${esc(who)}</b>). Schau vorbei und misch mit! 🎉`)
      + knopf('💬 Zur Community', `${site}/schuelerbereich#community`),
  });
}
