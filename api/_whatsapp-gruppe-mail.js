// ============================================================
//  _whatsapp-gruppe-mail.js — die Einladung in die WhatsApp-Gruppe
//
//  Julia, 29.10.2026: "Wir müssen allen Club-Mitgliedern eine Email
//  schicken, zur Erinnerung, dass sie gerne in unsere gemeinsame
//  WhatsApp Gruppe kommen KÖNNEN, wenn sie wollen. Es gibt zwar die
//  Kommunikation im Community chat, aber wenn es manchmal schnell
//  gehen muss, dann ist der Chat auf WhatsApp immer am schnellsten.
//  Komm also gerne rein. Es sind nur Club Mitglieder drin."
//
//  Ergänzungen von ihr beim Gegenlesen: "WENN du noch nicht drin
//  bist", "wenn du schon drin bist, dann ist super", ihre Nummer für
//  Rückfragen, und die Unterschrift "Julia & Team".
//
//  Und zuletzt, nach der Testmail: "Kannst du es einfach weiß machen?
//  Wie eine normale Mail von Julia, nichts Professionelles."
//
//  Deshalb KEIN Briefkasten-Layout: kein Creme, keine Karte, kein
//  Logo, kein türkiser Knopf. Weißer Grund, normale Schrift, der Link
//  als Link. Das Ganze soll aussehen wie eine Mail, die Julia eben
//  getippt hat — denn genau das ist es inhaltlich auch. Nur der
//  Impressum-Fuß bleibt, der muss bei einer Rundmail dabei sein; er
//  steht klein und leise am Ende.
//
//  Der Ton ist Einladung, nicht Aufforderung: zweimal steht da, dass
//  es völlig in Ordnung ist, nicht mitzumachen.
// ============================================================

import { rahmen, absatz, knopf, link, gruss } from './_mail-design.js';

export const GRUPPEN_LINK = 'https://chat.whatsapp.com/KkxQA5AAyNx48dR1bpX4Wk?mode=gi_t';
export const JULIA_NUMMER = '+49 176 43425306';
const JULIA_WA = 'https://wa.me/4917643425306';

function vornameVon(name, email) {
  const n = String(name || '').trim();
  if (n) return n.split(/\s+/)[0];
  return String(email || '').split('@')[0] || 'du';
}
function E(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* ------------------------------------------------------------------
   Derselbe Hinweis als Baustein fuer die Begruessungsmails.

   Julia, 31.10.2026: "Wenn wir neue Premium Mitglieder bekommen, dass
   sie in der Begruessungsmail auch die Info zu der WhatsApp Gruppe
   bekommen. Das ist ganz wichtig."

   Die Rundmail oben war einmalig. Ab jetzt haengt der Hinweis an den
   Mails, die ohnehin jedes neue Mitglied bekommt — dann muss niemand
   mehr daran denken. Der Baustein ist bewusst im hellen Markenlook
   gehalten, weil er in genau diese Mails eingesetzt wird, nicht in
   die weisse Handschrift-Mail von oben.
------------------------------------------------------------------ */
export function gruppeBlockHtml() {
  /* 16.12.2026: schlicht im Newsletter-Design (api/_mail-design.js) – kein farbiger Kasten mehr. Text unverändert. */
  return absatz('<b>&#128172; Komm gern in unsere WhatsApp-Gruppe</b>', 'margin-bottom:8px')
    + absatz('Dort sind nur Club-Mitglieder. Wenn es mal schnell gehen muss &mdash; eine Frage kurz vor der Stunde oder ein Satz, bei dem du unsicher bist &mdash; bist du dort am schnellsten dran. Mitmachen ist freiwillig; im Chat auf der Plattform liest du sowieso alles mit.')
    + knopf('In die WhatsApp-Gruppe', GRUPPEN_LINK);
}

export function gruppeBetreff() {
  return 'Magst du in unsere WhatsApp-Gruppe?';
}

export function gruppeHtml(name, email) {
  /* 16.12.2026: Newsletter-Design (api/_mail-design.js), wie alle Mails. Text unverändert;
     „Julia & Team“ ist jetzt der gemeinsame Gruß, das Impressum steht im Fuß. */
  const v = E(vornameVon(name, email));
  return rahmen({
    vorschau: 'Wir haben neben dem Chat auf der Plattform auch eine WhatsApp-Gruppe.',
    grund: 'Du bekommst diese Nachricht, weil du Mitglied im deutschoderwas club bist.',
    inhalt: absatz(`Hallo ${v},`)
      + absatz(`wir wollten dir nur kurz Bescheid sagen, falls du noch nicht drin bist: Wir
    haben neben dem Chat auf der Plattform auch eine WhatsApp-Gruppe. Wenn es
    mal schnell gehen muss, bist du da am schnellsten dran.`)
      + absatz(`Eine Frage kurz vor der Stunde, ein Satz, bei dem du unsicher bist, ein
    &bdquo;Wie sagt man das noch mal?&ldquo; &mdash; einfach rein damit.`)
      + absatz(`Drin sind nur Club-Mitglieder. Hier ist der Link:<br>
    ${link(GRUPPEN_LINK, GRUPPEN_LINK)}`)
      + absatz(`Und wenn du schon drin bist: super, dann hast du diese Mail einfach schon
    erledigt.`)
      + absatz(`Wenn du lieber im Chat auf der Plattform bleibst, ist das genauso in
    Ordnung. Dort liest du sowieso alles mit.`)
      + absatz(`Falls du Fragen hast, zur Gruppe oder zu irgendetwas anderem, schreib mir
    einfach direkt: ${link(JULIA_NUMMER, JULIA_WA)}`)
      + absatz('Bis bald,', 'margin-bottom:0')
      + gruss(),
  });
}
