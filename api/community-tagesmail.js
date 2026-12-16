// Abendliche Zusammenfassung aus dem Community-Chat (Brevo).
// Wird per Supabase pg_cron getriggert und schickt am Abend an alle
// aktiven Mitglieder eine Mail mit dem, was heute geschrieben wurde.
//
// Grundsaetze:
//  - Die Mail ist ein Anreisser, kein Ersatz fuer den Chat. Jeder Beitrag
//    steht angeschnitten da, und „weiterlesen“ fuehrt in genau den Kanal,
//    in dem er steht. Wer die Mail liest, soll hineingehen.
//  - Nur wenn es wirklich etwas zu erzaehlen gibt: kein Beitrag und keine
//    neue Podcastfolge, keine Mail.
//  - Hoechstens eine Mail pro Mitglied und Tag (email_log, kind 'chat-tag').
//  - Wer email_optout hat oder den Status 'beendet', bekommt nichts.
//  - Der Vorschau-Modus (?trocken=1) verschickt nichts, sondern gibt
//    die fertige Mail zurueck. Damit kann man sie ansehen, bevor sie rausgeht.
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, kicker, absatz, knopf, link, esc, FARBE } from './_mail-design.js';

/* Ein Beitrag als Anreisser. Bewusst kurz — etwa eine Zeile. Das reicht,
   um neugierig zu machen, und reicht nicht, um die Sache erledigt zu haben.
   Ob gekuerzt wurde, gibt die Funktion mit zurueck — nur dann steht
   „weiterlesen“ da. */
function anreissen(m, max = 55) {
  if (m.kind === 'audio') return { text: '🎧 Sprachnachricht', gekuerzt: true };
  if (m.kind === 'image') return { text: '📷 Bild' + (m.body ? ' · ' + m.body : ''), gekuerzt: true };
  const t = String(m.body || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return { text: t, gekuerzt: false };
  /* An der letzten Wortgrenze schneiden, nicht mitten im Wort. */
  const roh = t.slice(0, max);
  const schnitt = roh.lastIndexOf(' ');
  return { text: (schnitt > max * 0.6 ? roh.slice(0, schnitt) : roh).replace(/[,;:.\-–—]$/, '') + ' …', gekuerzt: true };
}

/* Aus den Rohbeitraegen die fertigen Kanalbloecke.
   Zweimal exakt dasselbe hintereinander ist ein Doppeltipp auf Senden und
   steht einmal da; gekuerzt wird sonst nichts — jeder Beitrag bekommt
   seine eigene Zeile, damit die Mail zeigt, wie viel wirklich los war. */
function gruppenBauen(msgs, chanBy, proKanal = 5) {
  const roh = [];
  for (const m of msgs) {
    const c = chanBy[m.channel];
    if (!c) continue;
    let g = roh.find((x) => x.slug === m.channel);
    if (!g) { g = { slug: m.channel, name: c.name, emoji: c.emoji, pos: c.sort_order || 99, alle: [] }; roh.push(g); }
    g.alle.push(m);
  }
  /* In der Reihenfolge der Kanalleiste, damit die Mail jeden Tag
     gleich gelesen wird und nicht danach, wer zufaellig zuerst schrieb. */
  roh.sort((a, b) => a.pos - b.pos);
  return roh.map((g) => {
    const zeilen = [];
    for (const m of g.alle) {
      const wer = String(m.author_name || 'Mitglied').split(' ')[0];
      const a = anreissen(m);
      const letzt = zeilen[zeilen.length - 1];
      if (letzt && letzt.wer === wer && letzt.text === a.text) { letzt.zaehlt++; continue; }
      zeilen.push({ wer, text: a.text, gekuerzt: a.gekuerzt, zaehlt: 1 });
    }
    const sichtbar = zeilen.slice(0, proKanal);
    const gezeigt = sichtbar.reduce((n, z) => n + z.zaehlt, 0);
    return { slug: g.slug, name: g.name, emoji: g.emoji, msgs: sichtbar, rest: g.alle.length - gezeigt };
  });
}

function mailHtml({ vorname, datum, kanaele, gesamt, leute, podcasts = [], podcastKopf = 'Neu im Podcast', site }) {
  const wortBeitrag = (n) => n === 1 ? 'weiterer Beitrag' : 'weitere Beiträge';
  const chatLink = (slug) => `${site}/konto.html?kanal=${encodeURIComponent(slug)}#community`;

  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher. */
  const bloecke = kanaele.map((k) => `
    <div style="margin:0 0 20px 0">
      ${link(`${k.emoji || ''} ${k.name}`.trim(), chatLink(k.slug))}
      ${k.msgs.map((m) => `
        <div style="margin-top:9px;padding-left:12px;border-left:2px solid ${FARBE.linie}">
          <div style="font-size:14px;font-weight:700;color:${FARBE.grau}">${esc(m.wer)}</div>
          <div style="font-size:16px;color:${FARBE.ink};line-height:1.5">${esc(m.text)}${m.gekuerzt ? `
            <a href="${chatLink(k.slug)}" style="color:${FARBE.tuerkisDunkel};font-weight:700;text-decoration:none;white-space:nowrap">weiterlesen&nbsp;›</a>` : ''}</div>
        </div>`).join('')}
      ${k.rest > 0 ? `
        <div style="margin-top:9px;padding-left:14px;font-size:14px">
          <a href="${chatLink(k.slug)}" style="color:${FARBE.tuerkisDunkel};font-weight:700;text-decoration:none">+ ${k.rest} ${wortBeitrag(k.rest)} in diesem Kanal ›</a>
        </div>` : ''}
    </div>`).join('');

  /* Jeden Tag vier neue Folgen, eine je Niveau. Titel und Thema stehen
     hier, damit man am Betreff und an der Mail sieht, ob es sich lohnt —
     angehoert wird auf der Podcastseite.
     Bei manchen Folgen ist das Thema fast der Titel noch einmal. Dann
     steht darunter lieber der Anreisser, sonst liest man dasselbe zweimal. */
  const untertitel = (p) => {
    const kern = String(p.titel || '').split(/[–—:]/)[0].trim().toLowerCase();
    const thema = String(p.thema || '').trim();
    if (thema && kern && thema.toLowerCase().indexOf(kern) !== 0) return thema;
    const k = String(p.kurz || '').replace(/\s+/g, ' ').trim();
    if (k) return k.length > 95 ? k.slice(0, 94).replace(/\s\S*$/, '') + ' …' : k;
    return thema;
  };
  const podcastBlock = podcasts.length ? `
     <div style="margin:4px 0 20px 0">
       <div style="font-size:17px;font-weight:700;color:${FARBE.ink}">🎧 ${esc(podcastKopf)}: ${podcasts.length} ${podcasts.length === 1 ? 'Folge' : 'Folgen'}</div>
       <div style="font-size:15px;color:${FARBE.grau};margin-top:3px;line-height:1.5">Für jedes Niveau eine — such dir deins aus und hör rein.</div>
       ${podcasts.map((p) => {
         /* Julia, 20.11.2026: "nicht einfach auf die Hauptseite sondern
            direkt dahin wohin es fuehren muss". Stimmt: Die Folgen
            standen als reiner Text da, anklickbar war nur der Knopf zum
            Verzeichnis. Jetzt fuehrt jeder Titel auf /folge/<id> - die
            Umleitung setzt den Hash #podcast/<id>, und wer sich erst
            anmelden muss, landet danach trotzdem bei genau dieser
            Folge (das Ziel liegt solange in dow-folge-ziel). */
         const ziel = p.id ? `${site}/folge/${encodeURIComponent(p.id)}` : `${site}/podcast.html`;
         return `
         <div style="margin-top:12px">
           <a href="${ziel}" style="text-decoration:none;color:inherit">
             <span style="font-size:14px;font-weight:700;color:${FARBE.tuerkisDunkel}">${esc(p.level)}</span>
             <span style="font-size:16px;font-weight:700;color:${FARBE.ink}"> ${esc(p.titel)}</span>
             <span style="font-size:14px;color:${FARBE.hell}">${p.dauer ? ' · ' + esc(p.dauer) : ''}</span>
           </a>
           ${untertitel(p) ? `<div style="font-size:15px;color:${FARBE.grau};line-height:1.5;margin-top:1px">${esc(untertitel(p))}</div>` : ''}
           <div style="margin-top:4px;font-size:15px">${link('▶︎ Diese Folge hören', ziel)}</div>
         </div>`;
       }).join('')}
       <div style="margin-top:14px;font-size:15px">${link('Zum Podcast', `${site}/podcast.html`)}</div>
     </div>` : '';

  const kopfText = gesamt
    ? `${gesamt} ${gesamt === 1 ? 'Beitrag' : 'Beiträge'} von ${leute} ${leute === 1 ? 'Person' : 'Leuten'}. Schau rein — eine Antwort dauert eine Minute und macht für den anderen den ganzen Tag.`
    : 'Im Chat war es heute still. Ein Satz von dir reicht, damit morgen etwas dasteht.';

  return rahmen({
    vorschau: kopfText,
    grund: 'Du bekommst diese Mail, weil du Mitglied im deutschoderwas club bist.',
    inhalt: kicker(`Heute im Club · ${datum}`) + titel(`Hallo ${vorname}, das war heute los`)
      + absatz(esc(kopfText))
      + `<div style="font-family:Inter,'Segoe UI',Helvetica,Arial,sans-serif">${bloecke}${podcastBlock}</div>`
      + knopf('Im Chat antworten', `${site}/konto.html#community`)
      + absatz(`Keine Lust mehr auf die Tagesmail? ${link('Hier abstellen', `${site}/konto.html#einstellungen`)}.`, `font-size:14px;color:${FARBE.grau}`),
  });
}

export default async function handler(req, res) {
  const trocken = String(req.query?.trocken || '') === '1';
  if (!trocken && !process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'BREVO_API_KEY fehlt' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';

  /* Der Tag laeuft von 00:00 bis jetzt, in Berliner Zeit gerechnet. */
  const jetzt = new Date();
  const teile = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(jetzt).reduce((a, p) => (a[p.type] = p.value, a), {});
  const heute = `${teile.year}-${teile.month}-${teile.day}`;
  const abTag = new Date(`${heute}T00:00:00+02:00`);   // Sommerzeit; im Winter eine Stunde frueher, das schadet nicht
  const datumText = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', weekday: 'long', day: 'numeric', month: 'long' }).format(jetzt);

  const { data: msgs } = await sb.from('community_messages')
    .select('id,channel,body,kind,author_name,created_at')
    .is('deleted_at', null)
    .gte('created_at', abTag.toISOString())
    .order('created_at', { ascending: true });

  const { data: chans } = await sb.from('community_channels').select('slug,name,emoji,sort_order').eq('is_active', true);
  const chanBy = Object.fromEntries((chans || []).map((c) => [c.slug, c]));
  const gruppen = gruppenBauen(msgs || [], chanBy);

  /* Die neuen Folgen, eine je Niveau, in fester Reihenfolge.
     Nicht nach Datum gefiltert, sondern danach, wann sie live gegangen
     sind: Eine Folge, die gestern um 20:45 fertig wurde, hat die Mail von
     gestern (20 Uhr) nicht mehr erwischt und gehoert in die von heute.
     Sechsundzwanzig Stunden decken den Abstand zweier Mails ab, ohne dass
     dieselbe Folge zweimal angekuendigt wird. */
  const REIHE = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const seit = new Date(jetzt.getTime() - 26 * 60 * 60000).toISOString();
  const { data: pods } = await sb.from('podcasts')
    .select('id,level,titel,thema,kurz,dauer,datum,status,created_at')
    .eq('status', 'live').gte('created_at', seit);
  const podcasts = (pods || []).slice()
    .sort((a, b) => REIHE.indexOf(a.level) - REIHE.indexOf(b.level));
  /* „Heute neu“ nur schreiben, wenn es auch stimmt. */
  const podcastKopf = podcasts.length && podcasts.every((p) => p.datum === heute)
    ? 'Heute neu im Podcast' : 'Neu im Podcast';

  const gesamt = (msgs || []).length;
  const leute = new Set((msgs || []).map((m) => m.author_name)).size;

  /* Ohne Beitraege und ohne neue Folge gibt es nichts zu erzaehlen. */
  if (!gruppen.length && !podcasts.length)
    return res.status(200).json({ ok: true, sent: 0, grund: 'heute nichts geschrieben und keine neue Folge' });

  const inhalt = (vorname) => mailHtml({ vorname, datum: datumText, kanaele: gruppen, gesamt, leute, podcasts, podcastKopf, site });
  const folgenText = `${podcasts.length} neue ${podcasts.length === 1 ? 'Folge' : 'Folgen'}`;
  const betreff = gesamt
    ? `Heute im Club: ${gesamt} ${gesamt === 1 ? 'Beitrag' : 'Beiträge'} 💬${podcasts.length ? ` und ${folgenText} 🎧` : ''}`
    : `${folgenText} im Podcast 🎧`;

  if (trocken) {
    return res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(inhalt('Julia'));
  }

  /* Julia, 20.11.2026, auf die Frage, ob sie die Mail erst einmal
     sehen will: "ja". ?trocken=1 zeigt sie nur im Browser - wie sie im
     Postfach ankommt, sieht man erst, wenn sie wirklich verschickt
     wurde. Darum dieser Weg: genau eine Mail an Julias eigene
     Adresse, kein Eintrag im Protokoll, niemand sonst bekommt etwas. */
  if (String(req.query?.test || '') === '1') {
    if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, grund: 'kein_brevo_schluessel' });
    const an = process.env.JULIA_EMAIL || 'deutschoderwas@gmail.com';
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email: an, name: 'Julia' }],
        subject: '[Test] ' + betreff,
        htmlContent: inhalt('Julia'),
      }),
    });
    if (!r.ok) return res.status(200).json({ ok: false, test: true, fehler: 'HTTP ' + r.status + ' ' + (await r.text().catch(() => '')).slice(0, 200) });
    return res.status(200).json({ ok: true, test: true, an, betreff });
  }

  const { data: alle } = await sb.from('profiles').select('id,name,email,status,email_optout,chat_mail_aus');
  const ziele = (alle || []).filter((p) => p.email && !p.email_optout && !p.chat_mail_aus && p.status !== 'beendet');
  if (!ziele.length) return res.status(200).json({ ok: true, sent: 0, grund: 'keine Empfaenger' });

  const refs = ziele.map((p) => `${p.id}:${heute}`);
  const { data: schon } = await sb.from('email_log').select('ref').eq('kind', 'chat-tag').in('ref', refs);
  const blockiert = new Set((schon || []).map((r) => r.ref));

  let sent = 0, errors = 0;
  for (const p of ziele) {
    const ref = `${p.id}:${heute}`;
    if (blockiert.has(ref)) continue;
    const { error: logErr } = await sb.from('email_log').insert({ kind: 'chat-tag', ref, user_id: p.id });
    if (logErr) continue;                       // gleichzeitiger Lauf hat sie schon
    const vorname = String(p.name || '').split(' ')[0] || 'du';
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email: p.email, name: p.name || undefined }],
        subject: betreff,
        htmlContent: inhalt(vorname),
      }),
    });
    if (r.ok) sent++;
    else { errors++; await sb.from('email_log').delete().eq('kind', 'chat-tag').eq('ref', ref); }
  }

  return res.status(200).json({ ok: true, sent, errors, beitraege: gesamt, folgen: podcasts.length });
}

/* Damit man die Mail ansehen kann, ohne sie zu verschicken. */
export { mailHtml, gruppenBauen };
