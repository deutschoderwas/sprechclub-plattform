// ============================================================
//  api/_mail-design.js — EIN Design für alle Mails (09.12.2026)
//
//  Julia: „Die Mails … müssen unserem Design angepasst werden …
//  ist alles einheitlich?“ – bisher hatte jede Mail ihr eigenes
//  Aussehen (Flaggen-Karte, Minz-Knopf, ganz ohne Design).
//
//  deutschoderwas-Stil, mailtauglich (Tabellen, Inline-Styles):
//  - Logo-Zeile „deutschoderwas club“ mit Schwarz-Rot-Gold-Strich
//  - große, dicke Überschrift (Cabinet Grotesk, sonst Arial Black)
//    mit gelbem Textmarker für das wichtige Wort
//  - Karten mit schwarzer Kontur, Knopf gelb mit schwarzer Kontur
//  - Zuruf in Handschrift, warmes Off-White, dunkler Fuß mit Impressum
//  Keine Emojis in Überschriften (Design-Regel).
// ============================================================

export const FARBE = {
  ink: '#14181B', grund: '#FAF6EC', weiss: '#FFFFFF', tuerkis: '#1B9BC0', tuerkisDunkel: '#0E6D85',
  gold: '#FFCE00', goldDunkel: '#E0A800', rot: '#D42A21', grau: '#5F6B76', soft: '#E6F8FC', creme: '#FFF6D6',
};
const F_TITEL = "'Cabinet Grotesk','Arial Black','Helvetica Neue',Arial,sans-serif";
const F_TEXT = "Inter,'Helvetica Neue',Helvetica,Arial,sans-serif";
const F_HAND = "'Caveat Brush','Comic Sans MS',cursive";
export const SITE = 'https://www.deutschoderwas-club.de';

export const esc = (s) => String(s == null ? '' : s)
  .replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* Überschrift: Teil in *Sternchen* bekommt den gelben Marker. */
export function titel(text) {
  const t = esc(text).replace(/\*(.+?)\*/g,
    `<span style="background:linear-gradient(transparent 55%,${FARBE.gold} 55%);padding:0 2px">$1</span>`);
  return `<h1 style="margin:0 0 14px;font-family:${F_TITEL};font-weight:900;font-size:30px;line-height:1.12;letter-spacing:-.5px;color:${FARBE.ink}">${t}</h1>`;
}
export function kicker(text, farbe = FARBE.tuerkisDunkel) {
  return `<p style="margin:0 0 8px;font-family:${F_TEXT};font-weight:800;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${farbe}">— ${esc(text)}</p>`;
}
export function absatz(html, stil = '') {
  return `<p style="margin:0 0 14px;font-family:${F_TEXT};font-size:16px;line-height:1.6;color:#2A3138;${stil}">${html}</p>`;
}
export function zuruf(text, farbe = FARBE.rot) {
  return `<p style="margin:4px 0 16px;font-family:${F_HAND};font-size:24px;line-height:1.2;color:${farbe};transform:rotate(-1deg)">${esc(text)}</p>`;
}
/* Karte mit schwarzer Kontur und farbigem Balken links */
export function karte(inhalt, akzent = FARBE.tuerkis, grund = FARBE.weiss) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px;border-collapse:separate">
<tr><td style="background:${grund};border:2px solid ${FARBE.ink};border-left:8px solid ${akzent};border-radius:14px;padding:16px 18px;font-family:${F_TEXT};font-size:15px;line-height:1.55;color:${FARBE.ink}">${inhalt}</td></tr>
<tr><td style="height:4px;line-height:4px;font-size:0;padding:0 0 0 6px"><div style="height:4px;background:${FARBE.ink};border-radius:0 0 10px 10px;margin-left:6px"></div></td></tr></table>`;
}
/* Kleines Etikett (z. B. Niveau, „Sprechclub“) */
export function etikett(text, grund = FARBE.gold, farbe = FARBE.ink) {
  return `<span style="display:inline-block;font-family:${F_TEXT};font-weight:800;font-size:11px;letter-spacing:1px;text-transform:uppercase;background:${grund};color:${farbe};border:1.5px solid ${FARBE.ink};border-radius:6px;padding:2px 8px">${esc(text)}</span>`;
}
/* Hauptknopf: gelb mit schwarzer Kontur (rot für „jetzt handeln“) */
export function knopf(text, href, art = 'gold') {
  const g = art === 'rot' ? FARBE.rot : art === 'tuerkis' ? FARBE.tuerkis : FARBE.gold;
  const f = art === 'gold' ? FARBE.ink : '#FFFFFF';
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px auto 20px"><tr>
<td style="background:${g};border:2px solid ${FARBE.ink};border-radius:12px;box-shadow:3px 3px 0 ${FARBE.ink}">
<a href="${esc(href)}" style="display:inline-block;padding:14px 26px;font-family:${F_TEXT};font-weight:800;font-size:16px;color:${f};text-decoration:none">${esc(text)} &rarr;</a></td></tr></table>`;
}
export function liste(punkte, farbe = FARBE.tuerkis) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 16px">${punkte.map(p =>
    `<tr><td valign="top" style="padding:3px 10px 3px 0;font-family:${F_TEXT};font-weight:900;color:${farbe};font-size:16px">&#10003;</td><td style="padding:3px 0;font-family:${F_TEXT};font-size:15px;line-height:1.5;color:#2A3138">${p}</td></tr>`).join('')}</table>`;
}
export function gruss(name = 'Julia & das deutschoderwas-Team') {
  return `<p style="margin:18px 0 0;font-family:${F_TEXT};font-size:15px;line-height:1.5;color:#2A3138">Bis bald!<br><b style="color:${FARBE.ink}">${esc(name)}</b></p>`;
}

/* Der Rahmen um jede Mail.
   vorschau: Text, den das Postfach neben dem Betreff zeigt.
   grund: warum bekommt man die Mail (rechtlich + Vertrauen). */
export function rahmen({ vorschau = '', inhalt = '', grund = '', abmelden = '' }) {
  return `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only"><title>deutschoderwas club</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Caveat+Brush&display=swap" rel="stylesheet">
<link href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@800,900&display=swap" rel="stylesheet"></head>
<body style="margin:0;padding:0;background:${FARBE.grund}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(vorschau)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${FARBE.grund}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td style="height:6px;font-size:0;line-height:0">
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
 <td style="height:6px;background:${FARBE.ink};border-radius:6px 0 0 0"></td><td style="height:6px;background:${FARBE.rot}"></td><td style="height:6px;background:${FARBE.goldDunkel}"></td><td style="height:6px;background:${FARBE.tuerkis};border-radius:0 6px 0 0"></td></tr></table></td></tr>
<tr><td style="background:${FARBE.weiss};border:2px solid ${FARBE.ink};border-top:0;border-radius:0 0 22px 22px;padding:26px 28px 28px">
 <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 22px"><tr><td style="font-family:${F_TITEL};font-weight:900;font-size:20px;letter-spacing:-.3px;color:${FARBE.ink};padding-bottom:4px">deutschoderwas <span style="color:${FARBE.tuerkis}">club</span></td></tr>
 <tr><td style="font-size:0;line-height:0"><table role="presentation" cellpadding="0" cellspacing="0" width="100%"><tr><td style="height:3px;background:${FARBE.ink}"></td><td style="height:3px;background:${FARBE.rot}"></td><td style="height:3px;background:${FARBE.goldDunkel}"></td></tr></table></td></tr></table>
 ${inhalt}
</td></tr>
<tr><td style="height:6px;font-size:0;line-height:0"><div style="height:6px;margin:0 10px 0 14px;background:${FARBE.ink};border-radius:0 0 14px 14px"></div></td></tr>
<tr><td style="padding:18px 20px 0;font-family:${F_TEXT};font-size:12px;line-height:1.6;color:${FARBE.grau};text-align:center">
 ${grund ? esc(grund) + '<br>' : ''}Fragen? Antworte einfach auf diese Mail – wir lesen jede Nachricht.<br>
 deutschoderwas · Julia Karackov · Wiesenstraße 38, 58119 Hagen · <a href="${SITE}/datenschutz.html" style="color:${FARBE.grau}">Datenschutz</a>${abmelden ? ` · <a href="${esc(abmelden)}" style="color:${FARBE.grau}">Abmelden</a>` : ''}
</td></tr></table></td></tr></table></body></html>`;
}
