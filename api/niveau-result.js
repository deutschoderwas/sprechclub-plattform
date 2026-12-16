// Ergebnis-Mail zum "Teste dein Deutschniveau"-Test (Brevo).
// Wird von der Hauptseite (niveautest.js) nach dem Test aufgerufen.
// POST { email, name?, level, overall?, modules?:[{skill,pct}], mode? }
// Öffentlich (kein Login) – nur E-Mail nötig. Erfasst den Lead in Brevo
// (Listen #10 + #32, SOURCE=Niveautest) und verschickt das Ergebnis im deutschoderwas-Design.

import { rahmen, titel, kicker, absatz, karte, knopf, gruss } from './_mail-design.js';

const SKILL_NAMES = { lesen: 'Leseverstehen', hoeren: 'Hörverstehen', bausteine: 'Sprachbausteine' };

const LEVEL_TEXT = {
  'unter A1': { t: 'Absoluter Anfang', d: 'Du startest gerade erst – der perfekte Moment, um mit den richtigen ersten Schritten schnell ins Sprechen zu kommen.' },
  'A1': { t: 'Anfänger (A1)', d: 'Du verstehst und benutzt einfache, alltägliche Ausdrücke und ganz einfache Sätze. Eine super Basis!' },
  'A2': { t: 'Grundlegende Kenntnisse (A2)', d: 'Du verständigst dich in einfachen, routinemäßigen Situationen und kannst über vertraute Themen sprechen.' },
  'B1': { t: 'Selbstständige Sprachverwendung (B1)', d: 'Du kommst in den meisten Alltagssituationen zurecht und sprichst zusammenhängend über Themen, die dich interessieren.' },
  'B2': { t: 'Fortgeschritten (B2)', d: 'Du verstehst komplexere Texte, sprichst spontan und fließend und kannst deinen Standpunkt klar vertreten.' },
  'C1': { t: 'Kompetente Sprachverwendung (C1)', d: 'Wow! Du verstehst anspruchsvolle Texte, sprichst flüssig und nutzt die Sprache wirksam und differenziert.' }
};
const LEVEL_TIP = {
  'unter A1': 'Starte mit den Grundlagen – im Sprechclub (A2-Gruppe) wirst du sanft abgeholt.',
  'A1': 'Bau Wortschatz und einfache Sätze aus – Aussprache- und Wortschatzclub helfen dir.',
  'A2': 'Jetzt geht es ums freie Sprechen! Die A2-Gruppe im Sprechclub ist genau dein Niveau.',
  'B1': 'Bring deine Fließigkeit aufs nächste Level: Debatten & Rollenspiele (B1/B2).',
  'B2': 'Feile an Nuancen und Idiomatik in der B2/C1-Gruppe.',
  'C1': 'Halte dein Niveau hoch mit anspruchsvollen Diskussionen im B2/C1-Sprechclub.'
};

export default async function handler(req, res) {
  // CORS: erlaubt Aufruf auch von deutschoderwas.de (Test eingebettet auf der Hauptseite)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'BREVO_API_KEY fehlt' });

  const { email, name, level, overall, modules, mode } = req.body || {};
  const mail = String(email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return res.status(400).json({ error: 'bad_email' });

  const lv = LEVEL_TEXT[level] ? level : 'A1';
  const vorname = (name || '').trim();
  const site = process.env.SITE_URL || 'https://deutschoderwas-club.de';

  // 1) Lead in Brevo erfassen (best effort, blockiert die Mail nicht)
  //    Julia 12.12.2026: Niveau-Test-Abonnenten muessen in die allgemeine Liste.
  //    #10 „EMail Newsletter STAN“ (allgemeine Liste) + #32 „Quelle: Niveautest“.
  //    Nur vorhandene Brevo-Felder (SOURCE, VORNAME) – unbekannte Felder liessen
  //    den Eintrag frueher scheitern. Bestehende Kontakte: SOURCE nicht ueberschreiben,
  //    nur zu den Listen hinzufuegen (entfernt nichts).
  const LISTEN = [10, 32];
  const kopf = { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json', accept: 'application/json' };
  try {
    const attr = Object.assign({ SOURCE: 'Niveautest' }, vorname ? { VORNAME: vorname } : {});
    const r = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST', headers: kopf,
      body: JSON.stringify({ email: mail, attributes: attr, listIds: LISTEN })
    });
    if (!r.ok) {
      // Kontakt gibt es schon → nur in die Listen aufnehmen
      for (const id of LISTEN) {
        await fetch('https://api.brevo.com/v3/contacts/lists/' + id + '/contacts/add', {
          method: 'POST', headers: kopf, body: JSON.stringify({ emails: [mail] })
        }).catch(function () {});
      }
    }
  } catch (e) { /* egal – Mail trotzdem senden */ }

  // 2) Ergebnis-Mail verschicken
  const html = brandedResultEmail({ vorname, level: lv, overall, modules: modules || [], site });
  let brevoStatus = 0;
  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email: mail, name: vorname || undefined }],
        subject: `Dein Deutschniveau: ${lv} 🎯`,
        htmlContent: html
      })
    });
    brevoStatus = r.status;
    if (!r.ok) return res.status(200).json({ ok: false, brevo: r.status });
  } catch (e) {
    return res.status(200).json({ ok: false, error: 'send_failed' });
  }
  return res.status(200).json({ ok: true, brevo: brevoStatus });
}

// ---- 16.12.2026: schlichtes Newsletter-Design (api/_mail-design.js) ----
function brandedResultEmail({ vorname, level, overall, modules, site }) {
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
  const info = LEVEL_TEXT[level] || LEVEL_TEXT['A1'];
  const tip = LEVEL_TIP[level] || LEVEL_TIP['A1'];

  const modZeilen = (modules || []).map((m) => {
    const nm = SKILL_NAMES[m.skill] || m.skill;
    const pct = Math.max(0, Math.min(100, Math.round(m.pct || 0)));
    return `<b>${esc(nm)}</b>: ${pct} / 100`;
  });

  return rahmen({
    vorschau: `Dein Deutschniveau steht fest: ${level}. Schau dir deine Auswertung an! 🎯`,
    titelTag: 'Dein Niveau-Test-Ergebnis',
    grund: 'Du bekommst diese E-Mail, weil du den Niveau-Test gemacht hast. Du kannst dich jederzeit abmelden.',
    inhalt: kicker('Dein Niveau-Test-Ergebnis')
      + titel(`Dein Niveau: *${level}*`)
      + absatz(`Hallo${vorname ? ' ' + esc(vorname) : ''},`)
      + absatz(`<b>${esc(info.t)}</b><br>${esc(info.d)}`)
      + (modZeilen.length
        ? absatz('<b>Deine Auswertung</b>', 'margin-bottom:6px')
          + karte(modZeilen.join('<br>')
            + (overall != null ? `<br>Gesamt: <b>${Math.round(overall)}%</b> richtig · bestanden ab 60% (wie bei Goethe &amp; telc).` : ''))
        : '')
      + absatz(`💡 <b>Dein nächster Schritt:</b> ${esc(tip)}`)
      + knopf('🚀 Zum passenden Sprechclub', `${site}/#preise`)
      + absatz('Viel Erfolg beim Deutschlernen!')
      + gruss(),
  });
}
