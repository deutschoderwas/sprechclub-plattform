// ============================================================
//  api/_mail-design.js — EIN Design für alle Mails
//
//  16.12.2026, Julia: „Die Emails MÜSSEN alle ganz normal wie der
//  Newsletter design sein, ganz schlicht mit dem Logo, fertig."
//
//  Vorbild ist der Brevo-Newsletter (z. B. Kampagne 117, Jahresstart):
//  - weißer Hintergrund, Text linksbündig, max. 540 px breit
//  - oben das Club-Logo: rundes Julia-Foto + „deutschoderwas club“
//    + Strich schwarz-rot-gold
//  - normaler Fließtext, fette Stellen mit <b>
//  - ein türkiser Knopf (Pille), Gruß „Liebe Grüße – Julia“
//  - unten wieder das Logo, Links, Impressum
//  Keine Kästen mit Kontur, keine Farbverläufe, kein dunkler Fuß.
//
//  Jede Mail baut sich aus diesen Bausteinen. Wer eine neue Mail
//  schreibt: rahmen({ vorschau, inhalt, grund }) + absatz/knopf/gruss.
// ============================================================

export const FARBE = {
  ink: '#14181A', grund: '#FFFFFF', weiss: '#FFFFFF', tuerkis: '#1B9BC0', tuerkisDunkel: '#0E6D85',
  gold: '#D7AA39', goldDunkel: '#D7AA39', rot: '#C33B2D', grau: '#6B7280', soft: '#F3F4F6', creme: '#FFFFFF',
  hell: '#9CA3AF', linie: '#E8DFCC', petrol: '#316B82',
};
const F_TITEL = "'Space Grotesk','Arial Black',Helvetica,Arial,sans-serif";
const F_TEXT = "Inter,'Segoe UI',Helvetica,Arial,sans-serif";
const F_HAND = "'Caveat Brush','Comic Sans MS',cursive";
export const SITE = 'https://www.deutschoderwas-club.de';
export const LOGO = SITE + '/start-bilder/01-deutschoderwas-logo.png';

export const esc = (s) => String(s == null ? '' : s)
  .replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* Strich schwarz-rot-gold unter der Wortmarke */
function strich(breite = '100%', rand = 'margin-top:6px') {
  const z = (farbe, r) => `<td height="5" bgcolor="${farbe}" style="background:${farbe};height:5px;line-height:5px;font-size:0;${r}">&nbsp;</td>`;
  return `<table role="presentation" width="${breite}" cellpadding="0" cellspacing="0" style="${rand}"><tr>${z(FARBE.ink, 'border-radius:3px 0 0 3px')}${z(FARBE.rot, '')}${z(FARBE.gold, 'border-radius:0 3px 3px 0')}</tr></table>`;
}

/* Das Club-Logo oben links – genau wie im Newsletter */
export function logo() {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 30px 0"><tr>
<td valign="middle" style="padding-right:11px"><a href="${SITE}/" style="text-decoration:none"><img src="${LOGO}" width="44" height="44" alt="deutschoderwas" style="width:44px;height:44px;border-radius:50%;display:block;border:0"></a></td>
<td valign="middle"><div style="font-family:${F_TITEL};font-size:21px;font-weight:700;color:${FARBE.ink};letter-spacing:-0.5px;line-height:1.15;white-space:nowrap">deutschoderwas <span style="color:${FARBE.petrol}">club</span></div>${strich()}</td>
</tr></table>`;
}

/* Überschrift: Teil in *Sternchen* wird rot hervorgehoben (wie „−30 % Rabatt“ im Newsletter). */
export function titel(text) {
  const t = esc(text).replace(/\*(.+?)\*/g, `<span style="color:${FARBE.rot}">$1</span>`);
  return `<p style="margin:0 0 16px 0;font-family:${F_TITEL};font-size:26px;font-weight:700;line-height:1.2;color:${FARBE.ink}">${t}</p>`;
}
/* Kleine Zeile über der Überschrift – schlicht, grau */
export function kicker(text) {
  return `<p style="margin:0 0 6px 0;font-family:${F_TEXT};font-size:14px;font-weight:600;color:${FARBE.grau}">${esc(text)}</p>`;
}
export function absatz(html, stil = '') {
  return `<p style="margin:0 0 16px 0;font-family:${F_TEXT};font-size:18px;line-height:1.65;color:${FARBE.ink};${stil}">${html}</p>`;
}
/* Früher Handschrift-Zuruf – jetzt einfach ein fetter Satz */
export function zuruf(text) {
  return `<p style="margin:0 0 16px 0;font-family:${F_TEXT};font-size:18px;line-height:1.5;font-weight:700;color:${FARBE.ink}">${esc(text)}</p>`;
}
/* Früher Karte mit Kontur – jetzt ein schlichter Absatz mit dünner Linie links */
export function karte(inhalt) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px 0"><tr>
<td style="border-left:3px solid ${FARBE.linie};padding:2px 0 2px 14px;font-family:${F_TEXT};font-size:17px;line-height:1.6;color:${FARBE.ink}">${inhalt}</td></tr></table>`;
}
/* Kleines Etikett – nur noch fetter Text */
export function etikett(text) {
  return `<b style="font-family:${F_TEXT};font-size:14px;color:${FARBE.tuerkisDunkel}">${esc(text)}</b>`;
}
/* Der Knopf aus dem Newsletter: türkise Pille, weiße Schrift */
export function knopf(text, href) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:4px 0 26px 0"><tr><td bgcolor="${FARBE.tuerkis}" style="background:${FARBE.tuerkis};border-radius:999px">
<a href="${esc(href)}" style="display:inline-block;padding:13px 28px;font-family:${F_TEXT};font-size:18px;font-weight:700;color:#FFFFFF;text-decoration:none">${esc(text)}</a></td></tr></table>`;
}
/* Textlink im Newsletter-Stil */
export function link(text, href) {
  return `<a href="${esc(href)}" style="color:${FARBE.tuerkisDunkel};font-weight:700">${esc(text)}</a>`;
}
export function liste(punkte) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 16px 0">${punkte.map(p =>
    `<tr><td valign="top" style="padding:2px 10px 2px 0;font-family:${F_TEXT};font-weight:700;color:${FARBE.tuerkisDunkel};font-size:17px">&#10003;</td><td style="padding:2px 0;font-family:${F_TEXT};font-size:17px;line-height:1.55;color:${FARBE.ink}">${p}</td></tr>`).join('')}</table>`;
}
/* Gruß wie im Newsletter: „Liebe Grüße“ + Julia in Handschrift */
export function gruss(name = 'Julia') {
  const n = /^julia\b/i.test(String(name)) || /deutschoderwas-Team/.test(String(name)) ? 'Julia' : name;
  return `<p style="margin:8px 0 2px 0;font-family:${F_TEXT};font-size:18px;color:${FARBE.ink}">Liebe Grüße</p>
<p style="margin:0 0 24px 0;font-family:${F_HAND};font-size:32px;line-height:1.1;color:${FARBE.tuerkisDunkel}">${esc(n)}</p>`;
}
/* Fuß wie im Newsletter: Logo mittig, Satz, Links, Impressum */
function fuss({ grund = '', abmelden = '' }) {
  const a = (t, h) => `<a href="${h}" style="color:${FARBE.tuerkisDunkel};text-decoration:none;font-weight:600">${t}</a>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 22px 0;border-top:1px solid ${FARBE.linie}"><tr><td align="center" style="padding:26px 0 0 0">
<a href="${SITE}/" style="text-decoration:none"><img src="${LOGO}" width="52" height="52" alt="deutschoderwas" style="width:52px;height:52px;border-radius:50%;display:block;margin:0 auto 10px auto;border:0"></a>
<div style="font-family:${F_TITEL};font-size:18px;font-weight:700;color:${FARBE.ink};letter-spacing:-0.4px">deutschoderwas <span style="color:${FARBE.petrol}">club</span></div>
${strich('150', 'margin:7px auto 10px auto')}
<div style="font-family:${F_TEXT};font-size:16px;color:#4B5563;margin:0 0 10px 0">Deutsch sprechen mit Spaß &amp; Leichtigkeit – jeden Tag live.</div>
<div style="font-family:${F_TEXT};font-size:15px">${a('Webseite', SITE + '/')} &nbsp;·&nbsp; ${a('Instagram', 'https://www.instagram.com/deutschoderwas/')} &nbsp;·&nbsp; ${a('YouTube', 'https://www.youtube.com/@deutschoderwas')}</div>
</td></tr></table>
<p style="margin:0;font-family:${F_TEXT};font-size:12px;line-height:1.6;color:${FARBE.hell};text-align:center">${grund ? esc(grund) + '<br>' : ''}Fragen? Antworte einfach auf diese Mail – wir lesen jede Nachricht.<br>
deutschoderwas · Julia Karackov · Wiesenstraße 38, 58119 Hagen · USt-ID: DE676677898 · <a href="https://deutschoderwas.de/" style="color:${FARBE.hell}">Impressum</a> · <a href="${SITE}/datenschutz.html" style="color:${FARBE.hell}">Datenschutz</a>${abmelden ? ` · <a href="${esc(abmelden)}" style="color:${FARBE.hell}">Abmelden</a>` : ''}</p>`;
}

/* Der Rahmen um jede Mail.
   vorschau: Text, den das Postfach neben dem Betreff zeigt.
   grund: warum bekommt man die Mail (rechtlich + Vertrauen). */
export function rahmen({ vorschau = '', inhalt = '', grund = '', abmelden = '', titelTag = 'deutschoderwas club' }) {
  return `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta name="color-scheme" content="light"><title>${esc(titelTag)}</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Space+Grotesk:wght@700&family=Caveat+Brush&display=swap" rel="stylesheet"></head>
<body style="margin:0;padding:0;background:#FFFFFF">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(vorschau)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFFFFF"><tr><td align="left" style="padding:24px 20px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:540px"><tr><td style="font-family:${F_TEXT};font-size:18px;line-height:1.65;color:${FARBE.ink}">
${logo()}
${inhalt}
${fuss({ grund, abmelden })}
</td></tr></table>
</td></tr></table></body></html>`;
}
