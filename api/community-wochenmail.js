// Woechentliche Rueckschau aus dem Community-Chat (Brevo).
// Wird sonntagabends per Supabase pg_cron getriggert.
//
// Sie ist bewusst etwas anderes als die Tagesmail: nicht was passiert ist,
// sondern was daraus haengen bleibt. Drei Teile:
//   1. Die Woche in Zahlen
//   2. Die Beitraege, auf die am meisten geantwortet wurde
//   3. Was man mitnehmen kann — die Impulse und Woerter der Woche
//
// Grundsaetze wie bei der Tagesmail: keine leere Mail, hoechstens eine
// pro Mitglied und Woche (email_log, kind 'chat-woche'), Abmeldung moeglich,
// und ?trocken=1 zeigt die Mail an, ohne sie zu verschicken.
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, kicker, absatz, knopf, link, liste, esc, FARBE } from './_mail-design.js';
const kurz = (t, max = 190) => {
  const s = String(t || '').replace(/\s+/g, ' ').trim();
  return s.length > max ? s.slice(0, max - 1) + '…' : s;
};

function mailHtml({ vorname, zeitraum, zahlen, top, mitnehmen, site }) {
  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher.
     Die Zahlen stehen ohne Kaesten nebeneinander. */
  const kachel = (wert, text) => `
    <td align="center" valign="top" style="padding:10px 6px;border-bottom:1px solid #E5E7EB">
      <div style="font-size:26px;font-weight:700;color:${FARBE.ink};line-height:1">${wert}</div>
      <div style="font-size:14px;color:${FARBE.grau};margin-top:4px">${esc(text)}</div>
    </td>`;
  const ff = "Inter,'Segoe UI',Helvetica,Arial,sans-serif";

  return rahmen({
    vorschau: `Die Woche im Club · ${zeitraum}`,
    grund: 'Du bekommst diese Mail, weil du Mitglied im deutschoderwas club bist.',
    inhalt: kicker(`Die Woche im Club · ${zeitraum}`) + titel(`Hallo ${vorname}, das ist diese Woche hängen geblieben`)
      + `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 22px 0;font-family:${ff}"><tr>
       ${kachel(zahlen.beitraege, zahlen.beitraege === 1 ? 'Beitrag' : 'Beiträge')}
       ${kachel(zahlen.leute, 'Leute haben geschrieben')}
       ${kachel(zahlen.kanaele, zahlen.kanaele === 1 ? 'Kanal' : 'Kanäle')}
     </tr></table>`
      + (top.length ? absatz('<b>Darüber wurde am meisten geredet</b>', 'margin-bottom:4px')
        + `<div style="margin:0 0 22px 0;font-family:${ff}">${top.map((t) => `
       <div style="margin-top:11px;padding-left:12px;border-left:2px solid ${FARBE.linie}">
         <div style="font-size:14px;color:${FARBE.grau}">${esc(t.kanal)} · ${esc(t.wer)}${t.antworten ? ` · ${t.antworten} ${t.antworten === 1 ? 'Antwort' : 'Antworten'}` : ''}</div>
         <div style="font-size:16px;color:${FARBE.ink};line-height:1.5;margin-top:2px">${esc(t.text)}</div>
       </div>`).join('')}</div>` : '')
      + (mitnehmen.length ? absatz('<b>Zum Mitnehmen</b>', 'margin-bottom:6px')
        + liste(mitnehmen.map((m) => esc(m))) : '')
      + knopf('In den Chat gehen', `${site}/konto.html#community`)
      + absatz('Diese Woche noch nichts geschrieben?<br>Ein Satz reicht. Fehler sind ausdrücklich erlaubt.')
      + absatz(`Keine Lust mehr auf die Wochenmail? ${link('Hier abstellen', `${site}/konto.html#einstellungen`)}.`, `font-size:14px;color:${FARBE.grau}`),
  });
}

export default async function handler(req, res) {
  const trocken = String(req.query?.trocken || '') === '1';
  if (!trocken && !process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'BREVO_API_KEY fehlt' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';

  const jetzt = new Date();
  const ab = new Date(jetzt.getTime() - 7 * 24 * 60 * 60000);
  const fmt = (d) => new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', day: 'numeric', month: 'long' }).format(d);
  const zeitraum = `${fmt(ab)} bis ${fmt(jetzt)}`;
  /* Kalenderwoche als Schluessel, damit die Mail sicher nur einmal geht. */
  const woche = `${jetzt.getUTCFullYear()}-KW${String(Math.ceil(((jetzt - new Date(Date.UTC(jetzt.getUTCFullYear(), 0, 1))) / 86400000 + 1) / 7)).padStart(2, '0')}`;

  const { data: msgs } = await sb.from('community_messages')
    .select('id,channel,body,kind,author_name,antwort_auf,created_at')
    .is('deleted_at', null)
    .gte('created_at', ab.toISOString())
    .order('created_at', { ascending: true });

  if (!msgs || !msgs.length) return res.status(200).json({ ok: true, sent: 0, grund: 'diese Woche nichts geschrieben' });

  const { data: chans } = await sb.from('community_channels').select('slug,name,emoji').eq('is_active', true);
  const chanBy = Object.fromEntries((chans || []).map((c) => [c.slug, c]));
  const echte = msgs.filter((m) => chanBy[m.channel]);
  if (!echte.length) return res.status(200).json({ ok: true, sent: 0, grund: 'nur stillgelegte Kanaele' });

  const zahlen = {
    beitraege: echte.length,
    leute: new Set(echte.map((m) => m.author_name)).size,
    kanaele: new Set(echte.map((m) => m.channel)).size,
  };

  /* Worauf am meisten geantwortet wurde. Wenn niemand geantwortet hat,
     nehmen wir stattdessen die laengsten Beitraege — die sind meistens
     die, in denen jemand etwas von sich erzaehlt hat. */
  const antwZahl = {};
  echte.forEach((m) => { if (m.antwort_auf) antwZahl[m.antwort_auf] = (antwZahl[m.antwort_auf] || 0) + 1; });
  const kandidaten = echte
    .filter((m) => m.kind === 'text' && !m.antwort_auf && String(m.body || '').trim().length > 25)
    .map((m) => ({
      kanal: (chanBy[m.channel].emoji ? chanBy[m.channel].emoji + ' ' : '') + chanBy[m.channel].name,
      wer: String(m.author_name || 'Mitglied').split(' ')[0],
      text: kurz(m.body),
      antworten: antwZahl[m.id] || 0,
      laenge: String(m.body || '').length,
    }))
    .sort((a, b) => (b.antworten - a.antworten) || (b.laenge - a.laenge))
    .slice(0, 3);

  /* Zum Mitnehmen: die Titel der Impulse, die diese Woche gelaufen sind.
     Das sind genau die Sachen, die jemand nachschlagen kann. */
  const abDatum = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(ab).reduce((a, p) => (a[p.type] = p.value, a), {});
  const { data: impulse } = await sb.from('community_impuls')
    .select('titel,art,zuletzt_am')
    .gte('zuletzt_am', `${abDatum.year}-${abDatum.month}-${abDatum.day}`)
    .order('zuletzt_am', { ascending: true });
  const mitnehmen = (impulse || []).filter((i) => i.titel).map((i) => i.titel);

  if (trocken) {
    return res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8')
      .send(mailHtml({ vorname: 'Julia', zeitraum, zahlen, top: kandidaten, mitnehmen, site }));
  }

  const { data: alle } = await sb.from('profiles').select('id,name,email,status,email_optout,chat_wochenmail_aus');
  const ziele = (alle || []).filter((p) => p.email && !p.email_optout && !p.chat_wochenmail_aus && p.status !== 'beendet');
  if (!ziele.length) return res.status(200).json({ ok: true, sent: 0, grund: 'keine Empfaenger' });

  const refs = ziele.map((p) => `${p.id}:${woche}`);
  const { data: schon } = await sb.from('email_log').select('ref').eq('kind', 'chat-woche').in('ref', refs);
  const blockiert = new Set((schon || []).map((r) => r.ref));

  let sent = 0, errors = 0;
  for (const p of ziele) {
    const ref = `${p.id}:${woche}`;
    if (blockiert.has(ref)) continue;
    const { error: logErr } = await sb.from('email_log').insert({ kind: 'chat-woche', ref, user_id: p.id });
    if (logErr) continue;
    const vorname = String(p.name || '').split(' ')[0] || 'du';
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email: p.email, name: p.name || undefined }],
        subject: 'Deine Woche im Club 📬',
        htmlContent: mailHtml({ vorname, zeitraum, zahlen, top: kandidaten, mitnehmen, site }),
      }),
    });
    if (r.ok) sent++;
    else { errors++; await sb.from('email_log').delete().eq('kind', 'chat-woche').eq('ref', ref); }
  }

  return res.status(200).json({ ok: true, sent, errors, beitraege: zahlen.beitraege });
}

/* Damit man die Mail ansehen kann, ohne sie zu verschicken. */
export { mailHtml };
