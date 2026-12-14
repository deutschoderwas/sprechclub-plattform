// Automatische Hausaufgaben-Korrektur (Julia 14.12.2026: „Wenn die Schüler die Hausaufgabe einreichen,
// müssen sie von mir automatisch die Korrektur erhalten … ich schaffe es nicht manuell“).
// Text → direkt korrigieren. Audio/Video → erst mit ElevenLabs Scribe abschreiben, dann korrigieren.
// Speichert in hausaufgaben_abgaben.korrektur und schickt dem Schüler die Mail „Deine Hausaufgabe ist korrigiert“.
// Lehrer können die Korrektur danach in der Nachbereitung weiter ändern und neu senden.

const MODEL = process.env.ANTHROPIC_MODEL || 'claude-haiku-4-5-20251001';
import { rahmen, titel, kicker, absatz, knopf, gruss, esc as mEsc } from './_mail-design.js';
const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));

async function abschreiben(sb, pfad) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error('eleven_key_missing');
  const { data } = await sb.storage.from('hausaufgaben').createSignedUrl(pfad, 3600);
  if (!data || !data.signedUrl) throw new Error('signed_url');
  let letzter = '';
  for (const modell of ['scribe_v2', 'scribe_v1']) {
    const fd = new FormData();
    fd.append('model_id', modell);
    fd.append('source_url', data.signedUrl);
    fd.append('language_code', 'de');
    fd.append('tag_audio_events', 'false');
    const r = await fetch('https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', headers: { 'xi-api-key': key }, body: fd, signal: AbortSignal.timeout(200000) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && typeof j.text === 'string') return j.text.trim();
    letzter = r.status + ' ' + JSON.stringify(j).slice(0, 200);
    if (!(r.status === 400 || r.status === 422) || !/model/i.test(letzter)) break;
  }
  throw new Error('scribe ' + letzter);
}

async function claude(prompt) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL, max_tokens: 2000, messages: [{ role: 'user', content: prompt }] }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error('anthropic ' + ((j && j.error && j.error.message) || r.status));
  let out = (j && j.content && j.content[0] && j.content[0].text) || '';
  return out.replace(/^```html\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
}

function promptBauen({ aufgabe, thema, niveau, text, gesprochen }) {
  return `Du bist Julia, eine herzliche, ermutigende Deutschlehrerin. Korrigiere die Hausaufgabe eines Deutschlerners (Niveau ${niveau}). ${gesprochen ? 'Der Schüler hat die Hausaufgabe GESPROCHEN (Sprachnachricht). Unten steht eine automatische Abschrift. Bewerte, was gesagt wurde – kleine Abschrift-Fehler (Satzzeichen, Groß/klein) nicht als Fehler zählen. Sprich den Schüler auf seine Sprachnachricht an.' : ''}
Duze den Schüler. Kein Gendern. Antworte NUR mit gültigem, einfachem HTML (keine <html>/<body>-Tags, kein Markdown, keine Code-Fences), freundlich und auf Deutsch, in genau dieser Struktur:

<p><b>✅ ${gesprochen ? 'So sagst du es richtig' : 'Deine korrigierte Version'}</b></p>
<p>… der Text des Schülers, sauber korrigiert. Verbesserte/geänderte Stellen mit <mark>…</mark> markieren. Stil des Schülers beibehalten, nicht komplett umschreiben. …</p>
<p><b>📝 Das ist dir aufgefallen</b></p>
<ul>
<li>2–4 kurze, konkrete Hinweise zu den wichtigsten Fehlern (Grammatik/Wortwahl), je mit Beispiel „❌ falsch → ✅ richtig". Freundlich und klar.</li>
</ul>
<p><b>💛 Ermutigung</b></p>
<p>… 1–2 warme, persönliche Sätze. Lobe konkret, was gut war. …</p>

Wenn die Abgabe gar nichts mit der Aufgabe zu tun hat oder fast leer ist, sag das freundlich und erkläre in 1–2 Sätzen, was die Aufgabe war.

AUFGABE: ${aufgabe}
THEMA: ${thema}

${gesprochen ? 'ABSCHRIFT DER SPRACHNACHRICHT' : 'ABGABE DES SCHÜLERS'}:
"""${text}"""`;
}

async function mailAnSchueler(sb, class_id, user_id) {
  if (!process.env.BREVO_API_KEY) return false;
  const [{ data: prof }, { data: cls }] = await Promise.all([
    sb.from('profiles').select('name,email,email_optout').eq('id', user_id).maybeSingle(),
    sb.from('classes').select('title,topic').eq('id', class_id).maybeSingle(),
  ]);
  if (!prof || !prof.email || prof.email_optout) return false;
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const vorname = (prof.name || '').split(' ')[0] || 'du';
  const thema = (cls && (cls.topic || cls.title)) || 'deine Stunde';
  const link = `${site}/nachbereitung.html?id=${class_id}&tab=hausaufgabe`;
  const html = rahmen({
    vorschau: `Deine Hausaufgabe zu ${thema} ist korrigiert`,
    inhalt: kicker('Hausaufgabe') + titel('Deine Hausaufgabe ist *korrigiert*!')
      + absatz(`Hallo ${mEsc(vorname)}, danke für deine Hausaufgabe zu <b>${mEsc(thema)}</b>! Ich habe sie korrigiert – mit deiner verbesserten Version, den wichtigsten Tipps und einer kurzen Rückmeldung.`)
      + knopf('Korrektur ansehen', link, 'gold')
      + gruss('Julia'),
  });
  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender: { name: 'Julia | deutschoderwas', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
      to: [{ email: prof.email, name: prof.name || undefined }],
      subject: `Deine Hausaufgabe ist korrigiert: ${thema}`,
      htmlContent: html,
    }),
  });
  return r.ok;
}

// Korrigiert eine Abgabe automatisch, wenn sie neu ist oder nach der letzten Korrektur geändert wurde.
export async function autoKorrigieren(sb, class_id, user_id, { mail = true } = {}) {
  if (!process.env.ANTHROPIC_API_KEY) return { ok: false, error: 'anthropic_key_missing' };
  const [{ data: ha }, { data: ab }, { data: cls }] = await Promise.all([
    sb.from('hausaufgaben').select('aufgabe').eq('class_id', class_id).maybeSingle(),
    sb.from('hausaufgaben_abgaben').select('text,medien_pfad,medien_typ,updated_at,submitted_at,korrigiert_at,korrektur').eq('class_id', class_id).eq('user_id', user_id).maybeSingle(),
    sb.from('classes').select('title,topic,level').eq('id', class_id).maybeSingle(),
  ]);
  if (!ab) return { ok: false, error: 'keine_abgabe' };
  const geaendert = new Date(ab.updated_at || ab.submitted_at || 0).getTime();
  if (ab.korrigiert_at && new Date(ab.korrigiert_at).getTime() >= geaendert) return { ok: true, skipped: 'schon_korrigiert' };

  let text = String(ab.text || '').trim(), gesprochen = false;
  if (ab.medien_pfad) {
    const abschrift = await abschreiben(sb, ab.medien_pfad);
    if (abschrift) { text = (text ? text + '\n\n' : '') + abschrift; gesprochen = true; }
  }
  if (!text) return { ok: false, error: 'leer' };

  const aufgabe = (ha && ha.aufgabe) || '';
  const thema = (cls && (cls.topic || cls.title)) || '';
  const niveau = (cls && cls.level) || 'A2–C1';
  let korrektur = await claude(promptBauen({ aufgabe, thema, niveau, text, gesprochen }));
  if (!korrektur) return { ok: false, error: 'leer_antwort' };
  if (gesprochen) korrektur = `<p style="color:#5F6B76;font-size:.9em"><i>Das hast du gesagt (automatische Abschrift):</i><br>${esc(text)}</p>` + korrektur;

  const { error } = await sb.from('hausaufgaben_abgaben')
    .update({ korrektur, korrigiert_at: new Date().toISOString(), korrektur_gelesen: false })
    .eq('class_id', class_id).eq('user_id', user_id);
  if (error) return { ok: false, error: 'speichern' };
  let gemailt = false;
  if (mail) { try { gemailt = await mailAnSchueler(sb, class_id, user_id); } catch (e) {} }
  return { ok: true, gesprochen, gemailt };
}

// Nachholen (Julia 14.12.): EINE Mail pro Schüler mit allen Hausaufgaben, die seit `seit` korrigiert wurden –
// statt vieler einzelner Mails (manche haben über 10 Abgaben).
export async function sammelMails(sb, seit) {
  if (!process.env.BREVO_API_KEY) return { ok: false, error: 'brevo_missing' };
  const { data: rows } = await sb.from('hausaufgaben_abgaben').select('class_id,user_id,korrigiert_at').gte('korrigiert_at', seit);
  const proUser = {};
  (rows || []).forEach(r => { (proUser[r.user_id] = proUser[r.user_id] || []).push(r.class_id); });
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const ergebnis = [];
  for (const uid of Object.keys(proUser)) {
    const ids = proUser[uid];
    const [{ data: prof }, { data: kl }] = await Promise.all([
      sb.from('profiles').select('name,email,email_optout').eq('id', uid).maybeSingle(),
      sb.from('classes').select('id,title,topic,starts_at').in('id', ids),
    ]);
    if (!prof || !prof.email || prof.email_optout) { ergebnis.push({ uid, gemailt: false }); continue; }
    const vorname = (prof.name || '').split(' ')[0] || 'du';
    const liste = (kl || []).sort((a, b) => new Date(b.starts_at) - new Date(a.starts_at)).map(c => {
      const d = c.starts_at ? new Date(c.starts_at).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', timeZone: 'Europe/Berlin' }) : '';
      return `<li style="margin:6px 0"><a href="${site}/nachbereitung.html?id=${c.id}&tab=hausaufgabe" style="color:#0E6D85;font-weight:700">${mEsc(c.topic || c.title || 'Stunde')}</a>${d ? ' · ' + d : ''}</li>`;
    }).join('');
    const n = ids.length;
    const html = rahmen({
      vorschau: n > 1 ? `${n} Hausaufgaben sind korrigiert` : 'Deine Hausaufgabe ist korrigiert',
      inhalt: kicker('Hausaufgaben') + titel(n > 1 ? `Deine *${n} Hausaufgaben* sind korrigiert!` : 'Deine Hausaufgabe ist *korrigiert*!')
        + absatz(`Hallo ${mEsc(vorname)}, danke für deine Geduld! ${n > 1 ? 'Deine Hausaufgaben sind jetzt alle korrigiert' : 'Deine Hausaufgabe ist jetzt korrigiert'} – mit deiner verbesserten Version, den wichtigsten Tipps und einer kurzen Rückmeldung. Ab jetzt bekommst du deine Korrektur immer direkt nach dem Einreichen.`)
        + `<ul style="padding-left:20px;font-size:15px;line-height:1.5;margin:8px 0 16px">${liste}</ul>`
        + gruss('Julia'),
    });
    let ok = false;
    try {
      const r = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST', headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: { name: 'Julia | deutschoderwas', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
          to: [{ email: prof.email, name: prof.name || undefined }],
          subject: n > 1 ? `Deine ${n} Hausaufgaben sind korrigiert` : 'Deine Hausaufgabe ist korrigiert',
          htmlContent: html,
        }),
      });
      ok = r.ok;
    } catch (e) {}
    ergebnis.push({ uid, anzahl: n, gemailt: ok });
  }
  return { ok: true, ergebnis };
}
