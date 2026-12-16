// Lehrer-Erinnerungen per E-Mail (Brevo).
// Wird stündlich getriggert (Supabase pg_cron -> pg_net POST auf diese Route).
//  (1) Kurze Erinnerung ~1 Std. vor jeder Stunde, die einem Lehrer zugeordnet ist.
//  (2) Vorabend-Tagesplan: jeden Abend um 20:00 (Berlin) der Plan fuer den naechsten Tag.
// Adressat ist teachers.email (NICHT die Schueler). email_log (kind:'teacher_reminder' /
// 'teacher_dayplan') sorgt fuer genau EINE Mail pro Stunde bzw. pro Lehrer-Tag.
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, kicker, absatz, karte, etikett, knopf, link, esc as mEsc, FARBE } from './_mail-design.js';

const TZ = 'Europe/Berlin';
const TIME_FMT    = new Intl.DateTimeFormat('de-DE', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
const WHEN_FMT    = new Intl.DateTimeFormat('de-DE', { timeZone: TZ, weekday: 'long', hour: '2-digit', minute: '2-digit' });
const DAYLABEL_FMT = new Intl.DateTimeFormat('de-DE', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long' });
const RANGE_FMT   = new Intl.DateTimeFormat('de-DE', { timeZone: TZ, day: 'numeric', month: 'short' });

function berlinHour(d) {
  return parseInt(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', hour12: false }).format(d), 10);
}
function berlinWeekday(d) {
  // 1=Mo … 7=So
  const wd = new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short' }).format(d);
  return { Sun: 7, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[wd];
}
function berlinDateKey(d) {
  // en-CA -> "YYYY-MM-DD" in Berliner Zeit (DST-sicher)
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}

async function sendBrevo(t, subject, html) {
  return fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
      to: [{ email: t.email, name: t.name || undefined }],
      subject,
      htmlContent: html,
    }),
  });
}

export default async function handler(req, res) {
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'BREVO_API_KEY fehlt' });
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const now = new Date();

  const { data: teachers } = await sb.from('teachers').select('id,name,email,profile_id');
  const tmap = Object.fromEntries((teachers || []).map(t => [t.id, t]));
  // Julia, 01.11.2026: Assistenzlehrer haben die gleichen Rechte wie der Hauptlehrer –
  // sie bekommen also auch alle Erinnerungen. Haupt- + (2.) Assistenz, ohne Doppelte.
  const lehrerVon = c => [...new Set([c.teacher_id, c.assist_teacher_id, c.assist_teacher2_id].filter(Boolean))];
  const { data: clubs } = await sb.from('clubs').select('slug,name,emoji,color');
  const clubmap = Object.fromEntries((clubs || []).map(c => [c.slug, c]));

  let soonSent = 0, planSent = 0, errors = 0;

  // ---------- (1) Kurze Erinnerung ~1 Std. vorher ----------
  {
    const until = new Date(now.getTime() + 90 * 60 * 1000);
    const { data: cls } = await sb.from('classes')
      .select('id,title,level,topic,starts_at,zoom_link,club,capacity,teacher_id,assist_teacher_id,assist_teacher2_id')
      .gt('starts_at', now.toISOString()).lt('starts_at', until.toISOString())
      .eq('is_cancelled', false);

    for (const c of (cls || [])) for (const tid of lehrerVon(c)) {
      const t = tmap[tid];
      if (!t?.email) continue;
      // Hauptlehrer behaelt die alte ref (= Stunden-ID), Assistenz bekommt eine eigene.
      const ref = tid === c.teacher_id ? `${c.id}` : `${c.id}:${tid}`;
      const { error: logErr } = await sb.from('email_log').insert({ kind: 'teacher_reminder', ref, user_id: t.profile_id || null });
      if (logErr) continue; // schon erinnert

      const { data: bk } = await sb.from('bookings').select('user_id').eq('class_id', c.id).eq('status', 'booked');
      const ids = (bk || []).map(b => b.user_id);
      let students = [];
      if (ids.length) {
        const { data: ps } = await sb.from('profiles').select('name,email').in('id', ids);
        students = (ps || []).map(p => p.name || p.email).filter(Boolean);
      }
      const club = clubmap[c.club] || null;
      const when = WHEN_FMT.format(new Date(c.starts_at));
      const html = teacherSoonEmail({
        teacherName: (t.name || '').split(' ')[0] || 'du',
        cls: c, when, site,
        clubName: club?.name || '', clubEmoji: club?.emoji || '', clubColor: club?.color || '#7ED8EA',
        students, count: students.length,
      });
      const r = await sendBrevo(t, `⏰ Gleich unterrichtest du: ${c.title} – ${TIME_FMT.format(new Date(c.starts_at))} Uhr`, html);
      if (r.ok) soonSent++; else { errors++; await sb.from('email_log').delete().eq('kind', 'teacher_reminder').eq('ref', ref); }
    }
  }

  // ---------- (2) Vorabend-Tagesplan (nur 20:00 Berlin) ----------
  if (berlinHour(now) === 20) {
    const tomorrowKey = berlinDateKey(new Date(now.getTime() + 24 * 3600 * 1000));
    const windowEnd = new Date(now.getTime() + 50 * 3600 * 1000);
    const { data: cls } = await sb.from('classes')
      .select('id,title,level,topic,starts_at,club,capacity,teacher_id,assist_teacher_id,assist_teacher2_id')
      .gt('starts_at', now.toISOString()).lt('starts_at', windowEnd.toISOString())
      .eq('is_cancelled', false).order('starts_at');

    const tomorrow = (cls || []).filter(c => berlinDateKey(new Date(c.starts_at)) === tomorrowKey);
    const ids = tomorrow.map(c => c.id);
    let counts = {};
    if (ids.length) {
      const { data: bk } = await sb.from('bookings').select('class_id').in('class_id', ids).eq('status', 'booked');
      (bk || []).forEach(b => { counts[b.class_id] = (counts[b.class_id] || 0) + 1; });
    }
    const byTeacher = {};
    tomorrow.forEach(c => lehrerVon(c).forEach(tid => { (byTeacher[tid] = byTeacher[tid] || []).push(c); }));
    const dateLabel = DAYLABEL_FMT.format(new Date(now.getTime() + 24 * 3600 * 1000));

    for (const [tid, list] of Object.entries(byTeacher)) {
      const t = tmap[tid];
      if (!t?.email) continue;
      const ref = `${tid}:${tomorrowKey}`;
      const { error: logErr } = await sb.from('email_log').insert({ kind: 'teacher_dayplan', ref, user_id: t.profile_id || null });
      if (logErr) continue; // Tagesplan schon verschickt

      const items = list.map(c => ({
        time: TIME_FMT.format(new Date(c.starts_at)),
        cls: c, club: clubmap[c.club] || null, count: counts[c.id] || 0,
      }));
      const html = teacherDayPlanEmail({ teacherName: (t.name || '').split(' ')[0] || 'du', dateLabel, items, site });
      const r = await sendBrevo(t, `🗓️ Dein Plan für morgen (${list.length} Stunde${list.length > 1 ? 'n' : ''})`, html);
      if (r.ok) planSent++; else { errors++; await sb.from('email_log').delete().eq('kind', 'teacher_dayplan').eq('ref', ref); }
    }
  }

  // ---------- (3) Wochenüberblick (Sonntag 18:00 Berlin, Plan für die kommende Woche) ----------
  let weekSent = 0;
  if (berlinWeekday(now) === 7 && berlinHour(now) === 18) {
    const dow = berlinWeekday(now);
    const daysToMon = ((1 - dow + 7) % 7) || 7;          // bis zum nächsten Montag (1..7)
    const monday = new Date(now.getTime() + daysToMon * 24 * 3600 * 1000);
    const sunday = new Date(now.getTime() + (daysToMon + 6) * 24 * 3600 * 1000);
    const weekStartKey = berlinDateKey(monday);
    const weekEndKey = berlinDateKey(new Date(now.getTime() + (daysToMon + 7) * 24 * 3600 * 1000)); // Mo der Folgewoche (exklusiv)
    const windowEnd = new Date(now.getTime() + (daysToMon + 8) * 24 * 3600 * 1000);

    const { data: cls } = await sb.from('classes')
      .select('id,title,level,topic,starts_at,club,capacity,teacher_id,assist_teacher_id,assist_teacher2_id')
      .gt('starts_at', now.toISOString()).lt('starts_at', windowEnd.toISOString())
      .eq('is_cancelled', false).order('starts_at');

    const week = (cls || []).filter(c => {
      const k = berlinDateKey(new Date(c.starts_at));
      return k >= weekStartKey && k < weekEndKey;
    });
    const ids = week.map(c => c.id);
    let counts = {};
    if (ids.length) {
      const { data: bk } = await sb.from('bookings').select('class_id').in('class_id', ids).eq('status', 'booked');
      (bk || []).forEach(b => { counts[b.class_id] = (counts[b.class_id] || 0) + 1; });
    }
    const byTeacher = {};
    week.forEach(c => lehrerVon(c).forEach(tid => { (byTeacher[tid] = byTeacher[tid] || []).push(c); }));
    const weekLabel = `${RANGE_FMT.format(monday)} – ${RANGE_FMT.format(sunday)}`;

    for (const [tid, list] of Object.entries(byTeacher)) {
      const t = tmap[tid];
      if (!t?.email) continue;
      const ref = `${tid}:${weekStartKey}`;
      const { error: logErr } = await sb.from('email_log').insert({ kind: 'teacher_weekplan', ref, user_id: t.profile_id || null });
      if (logErr) continue; // Wochenplan schon verschickt

      const byDay = {};
      list.forEach(c => { const k = berlinDateKey(new Date(c.starts_at)); (byDay[k] = byDay[k] || []).push(c); });
      const days = Object.keys(byDay).sort().map(k => ({
        dayLabel: DAYLABEL_FMT.format(new Date(byDay[k][0].starts_at)),
        items: byDay[k].map(c => ({ time: TIME_FMT.format(new Date(c.starts_at)), cls: c, club: clubmap[c.club] || null, count: counts[c.id] || 0 })),
      }));
      const html = teacherWeekPlanEmail({ teacherName: (t.name || '').split(' ')[0] || 'du', weekLabel, days, site });
      const r = await sendBrevo(t, `🗓️ Dein Plan für nächste Woche (${list.length} Stunde${list.length > 1 ? 'n' : ''})`, html);
      if (r.ok) weekSent++; else { errors++; await sb.from('email_log').delete().eq('kind', 'teacher_weekplan').eq('ref', ref); }
    }
  }

  return res.status(200).json({ ok: true, soonSent, planSent, weekSent, errors });
}

// ---- 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher. ----
const _esc = mEsc;
const LEHRERBEREICH = 'https://deutschoderwas-club.de/admin.html';

function _shell(inhalt, preview) {
  return rahmen({
    vorschau: preview,
    grund: 'Interne Lehrer-Info · deutschoderwas club 🇩🇪',
    inhalt: inhalt + absatz(link('Zum Lehrerbereich', LEHRERBEREICH), 'font-size:15px'),
  });
}

/* Eine Stunde im Plan: schlichte Zeile mit duenner grauer Linie, keine Farbkaesten. */
function _stundeZeile(it) {
  const chip = it.club?.name ? etikett(`${it.club.emoji || ''} ${it.club.name}`.trim()) : '';
  return `
      <tr><td style="padding:10px 0;border-bottom:1px solid #E5E7EB;font-family:Inter,'Segoe UI',Helvetica,Arial,sans-serif;color:${FARBE.ink}">
        <div style="font-size:16px;font-weight:700">🕒 ${_esc(it.time)} Uhr <span style="font-weight:600;color:${FARBE.grau};font-size:14px">· ${_esc(it.cls.level)}</span></div>
        ${chip ? `<div style="margin:3px 0 2px">${chip}</div>` : ''}
        <div style="font-size:15px;font-weight:700">${_esc(it.cls.title)}${it.cls.topic ? ` <span style="color:${FARBE.grau};font-weight:500">· ${_esc(it.cls.topic)}</span>` : ''}</div>
        <div style="font-size:14px;color:${FARBE.grau};margin-top:3px">👥 ${it.count}/${it.cls.capacity || 0} gebucht</div>
      </td></tr>`;
}
const _tabelle = (rows) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 18px 0">${rows}</table>`;

function teacherSoonEmail({ teacherName, cls, when, site, clubName, clubEmoji, clubColor, students, count }) {
  const topic = cls.topic ? ` · ${_esc(cls.topic)}` : '';
  const clubChip = clubName ? etikett(`${clubEmoji || ''} ${clubName}`.trim()) : '';
  const studentLines = count
    ? `<div style="margin-top:8px"><b>${count}</b> gebucht: <span style="color:${FARBE.grau}">${_esc(students.slice(0, 8).join(', '))}${count > 8 ? ' …' : ''}</span></div>`
    : `<div style="color:${FARBE.grau};margin-top:8px">Noch keine Buchung für diese Stunde.</div>`;
  const inhalt = titel('⏰ Gleich unterrichtest du!')
    + absatz(`Hallo ${_esc(teacherName)},<br>deine Stunde beginnt in etwa einer Stunde. Hier die Details: 💛`)
    + karte(`${clubChip ? `<div>${clubChip}</div>` : ''}<div style="font-weight:700">${_esc(cls.title)}</div>`
      + `<div style="color:${FARBE.grau}">${_esc(cls.level)}${topic}</div>`
      + `<div style="font-weight:700">🗓️ ${_esc(when)} Uhr</div>`
      + studentLines)
    + knopf('🔴 Zum Klassenraum starten', `${site}/klassenraum.html?stunde=${cls.id}`)
    + absatz('Viel Freude beim Unterrichten!<br><b>deutschoderwas club</b>');
  return _shell(inhalt, `Deine Stunde ${cls.title} beginnt bald – ${when} Uhr.`);
}

function teacherDayPlanEmail({ teacherName, dateLabel, items, site }) {
  const rows = items.map(_stundeZeile).join('');
  const inhalt = kicker(dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1)) + titel('🗓️ Dein Plan für morgen')
    + absatz(`Hallo ${_esc(teacherName)}, das steht morgen bei dir an:`)
    + _tabelle(rows)
    + absatz(`Wer genau gebucht hat, siehst du jederzeit im ${link('Lehrerbereich', LEHRERBEREICH)}.
          Etwa 1 Std. vor jeder Stunde bekommst du nochmal eine kurze Erinnerung.`, `font-size:15px;color:${FARBE.grau}`)
    + absatz('Einen guten Unterrichtstag!<br><b>deutschoderwas club</b>');
  return _shell(inhalt, `Dein Plan für morgen: ${items.length} Stunde(n).`);
}

function teacherWeekPlanEmail({ teacherName, weekLabel, days, site }) {
  const total = days.reduce((n, d) => n + d.items.length, 0);
  const dayBlocks = days.map(d =>
    `<p style="margin:14px 0 0 0;font-family:Inter,'Segoe UI',Helvetica,Arial,sans-serif;font-size:16px;font-weight:700;color:${FARBE.ink};text-transform:capitalize">${_esc(d.dayLabel)}</p>`
    + _tabelle(d.items.map(_stundeZeile).join(''))).join('');
  const inhalt = kicker(`${weekLabel} · ${total} Stunde${total > 1 ? 'n' : ''}`) + titel('🗓️ Dein Plan für nächste Woche')
    + absatz(`Hallo ${_esc(teacherName)}, hier dein Überblick für die kommende Woche:`)
    + dayBlocks
    + absatz(`Details &amp; wer gebucht hat: jederzeit im ${link('Lehrerbereich', LEHRERBEREICH)}.
          Du bekommst zusätzlich am Vorabend und ~1 Std. vor jeder Stunde eine Erinnerung.`, `font-size:15px;color:${FARBE.grau}`)
    + absatz('Eine gute Woche!<br><b>deutschoderwas club</b>');
  return _shell(inhalt, `Dein Plan für nächste Woche: ${total} Stunde(n).`);
}
