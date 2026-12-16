// Schickt den gebuchten Schülern einer Stunde eine E-Mail mit dem Link zur Nachbereitung
// (material_post = der vom Lehrer hinterlegte Handout-Link). Wird vom Admin per Knopf ausgelöst.
// POST { classId } + Authorization: Bearer <Admin/Lehrer-Token>
// Drosselung über email_log (kind 'nachb_link'): jeder Schüler bekommt pro Stunde nur 1 Mail.
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, absatz, karte, knopf, FARBE } from './_mail-design.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, error: 'brevo_missing' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const { classId } = req.body || {};
  if (!token || !classId) return res.status(400).json({ ok: false, error: 'bad_request' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  const { data: { user: caller } = {}, error: uerr } = await sb.auth.getUser(token);
  if (uerr || !caller) return res.status(401).json({ ok: false, error: 'unauthorized' });
  const { data: me } = await sb.from('profiles').select('is_admin,is_teacher').eq('id', caller.id).maybeSingle();
  if (!me || !(me.is_admin || me.is_teacher)) return res.status(403).json({ ok: false, error: 'not_admin' });

  const { data: cls } = await sb.from('classes').select('id,title,topic,level,material_post').eq('id', classId).maybeSingle();
  if (!cls) return res.status(200).json({ ok: false, error: 'class_not_found' });
  // Link: eigener „Material nach dem Unterricht"-Link, sonst automatisch die interaktive Nachbereitung.
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const link = cls.material_post || `${site}/nachbereitung.html?id=${classId}`;

  const { data: bks } = await sb.from('bookings').select('user_id').eq('class_id', classId).eq('status', 'booked');
  if (!bks || !bks.length) return res.status(200).json({ ok: true, sent: 0, reason: 'keine Schüler gebucht' });
  const ids = [...new Set(bks.map(b => b.user_id))];
  const { data: profs } = await sb.from('profiles').select('id,name,email,email_optout').in('id', ids);

  // Live-Mitschriften der Stunde: alle Gruppen + Hauptraum (grp 0), und wer in welcher Gruppe war.
  const grpNotes = {};
  try { const { data: gnRows } = await sb.from('group_notes').select('grp,notes').eq('class_id', classId);
    (gnRows || []).forEach(r => { grpNotes[String(r.grp)] = r.notes || ''; }); } catch (_) {}
  const memberGrp = {};
  try { const { data: gmRows } = await sb.from('class_group_members').select('user_id,grp').eq('class_id', classId);
    (gmRows || []).forEach(r => { memberGrp[r.user_id] = r.grp; }); } catch (_) {}
  let hauptraum = '';
  try { const { data: cnRow } = await sb.from('class_notes').select('notes').eq('class_id', classId).maybeSingle(); hauptraum = (cnRow && cnRow.notes) || ''; } catch (_) {}

  const thema = cls.topic || cls.title || 'deine Stunde';
  let sent = 0, skipped = 0;
  for (const p of (profs || [])) {
    if (!p.email || p.email_optout) { skipped++; continue; }
    const ref = `${classId}:${p.id}`;
    const { error: logErr } = await sb.from('email_log').insert({ kind: 'nachb_link', ref, user_id: p.id });
    if (logErr) { skipped++; continue; } // schon gesendet
    const vorname = (p.name || '').split(' ')[0] || 'du';
    // Mitschrift dieses Schülers: eigene Kleingruppe + Hauptraum, verbatim.
    let mitschrift = '';
    const eigen = memberGrp[p.id];
    if (eigen != null && String(eigen) !== '0' && hatText(grpNotes[String(eigen)])) {
      mitschrift += mitschriftBlock('#138a8a', '👥 Eure Kleingruppe' + (eigen ? ' (Gruppe ' + esc0(eigen) + ')' : ''), grpNotes[String(eigen)]);
    }
    if (hatText(hauptraum)) {
      mitschrift += mitschriftBlock('#DD0000', '🏛️ Aus dem Hauptraum (alle zusammen)', hauptraum);
    }
    const html = mail({ vorname, thema, level: cls.level || '', link, mitschrift });
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email: p.email, name: p.name || undefined }],
        subject: `📝 Deine Mitschrift & Nachbereitung: ${thema}`,
        htmlContent: html,
      }),
    });
    if (r.ok) sent++; else { await sb.from('email_log').delete().eq('kind', 'nachb_link').eq('ref', ref); skipped++; }
  }
  // „Verschickt"-Status auf der Stunde festhalten (für die Anzeige im Admin).
  try {
    const { count: total } = await sb.from('email_log').select('*', { count: 'exact', head: true })
      .eq('kind', 'nachb_link').like('ref', `${classId}:%`);
    await sb.from('classes').update({ nachb_sent_at: new Date().toISOString(), nachb_sent_count: total || sent }).eq('id', classId);
  } catch (_) { /* Status ist nice-to-have */ }
  return res.status(200).json({ ok: true, sent, skipped });
}

function esc0(x){ return String(x==null?'':x).replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c])); }
function sauber(html){
  return String(html||'')
    .replace(/<script[\s\S]*?<\/script>/gi,'')
    .replace(/ on[a-z]+\s*=\s*"[^"]*"/gi,'')
    .replace(/ on[a-z]+\s*=\s*'[^']*'/gi,'')
    .replace(/javascript:/gi,'');
}
function hatText(html){ return sauber(html).replace(/<[^>]+>/g,'').trim().length > 0; }
function mitschriftBlock(farbe, titel, notes){
  return `<p style="margin:12px 0 6px 0;font-family:Inter,'Segoe UI',Helvetica,Arial,sans-serif;font-size:16px;font-weight:700;color:${FARBE.ink}">${titel}</p>`
    + karte(`<div style="font-size:16px;line-height:1.7;color:${FARBE.ink}">${sauber(notes)}</div>`);
}
// 16.12.2026: schlichtes Newsletter-Design (api/_mail-design.js) – Inhalt wie vorher.
function mail({ vorname, thema, level, link, mitschrift }) {
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
  return rahmen({
    vorschau: `Deine Nachbereitung zu ${thema} ist da!`,
    inhalt: titel('📖 Deine Nachbereitung ist da!')
      + absatz(`Hallo ${esc(vorname)},`)
      + absatz(`deine Nachbereitung zu <b>${esc(thema)}</b>${level ? ` (${esc(level)})` : ''} ist fertig – mit Zusammenfassung, Vokabeln, Übungen &amp; Fehlerkorrektur. Schau gleich rein und wiederhole die Stunde! 🎯`)
      + (mitschrift ? absatz(`<b>📝 Eure Live-Mitschrift</b><br><span style="font-size:15px;color:${FARBE.grau}">Genau das, was im Unterricht live mitgeschrieben wurde — damit nichts verloren geht.</span>`) + mitschrift : '')
      + knopf('📖 Zur vollen Nachbereitung', link)
      + absatz('Üb die neuen Vokabeln auch im Vokabeltrainer im Schülerbereich · deutschoderwas-club.de', `color:${FARBE.grau};font-size:15px`),
  });
}
