// ============================================================
//  deutschoderwas club — "Schade, dass du gehst"
//
//  Julia, 18.10.2026: "Diese Schüler sollen auch eine Mail
//  erhalten: Schade, dass du gehst (und darauf aufmerksam
//  machen, dass man zu Premium wechseln kann, um täglich zu
//  sprechen)."
//
//  Sie geht an dem Tag raus, an dem das Abo wirklich abgelaufen
//  ist — nicht an dem Tag, an dem jemand kuendigt. Dazwischen
//  liegt oft ein ganzer Monat, den die Person bezahlt hat und in
//  dem sie noch dabei ist; ihr dort "schade, dass du gehst" zu
//  schreiben, waere zweimal falsch.
//
//  Zwei Fassungen, weil zwei verschiedene Menschen sie lesen:
//    community — hat nie live gesprochen. Fuer sie ist Premium
//                nicht "mehr vom Gleichen", sondern das, was sie
//                eigentlich wollte: jeden Tag reden.
//    premium   — war schon drin. Ihr Premium anzubieten waere
//                albern; sie bekommt eine offene Tuer.
//
//  Kein Rabatt, kein Countdown, kein Druck. Wer geht, darf gehen.
// ============================================================

import { rahmen, titel, absatz, karte, etikett, knopf, FARBE } from './_mail-design.js';

const esc = (s) => String(s == null ? '' : s)
  .replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));

const SEITE = 'https://www.deutschoderwas-club.de';

/* Das Datum, bis zu dem bezahlt war — in deutscher Zeit. Ohne
   timeZone steht bei jemandem in Mexiko der Vortag, und eine
   Abschiedsmail, die das Datum falsch nennt, liest sich wie ein
   Fehler im Konto. */
export function abschiedDatum(iso) {
  try {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('de-DE', {
      timeZone: 'Europe/Berlin', day: 'numeric', month: 'long', year: 'numeric'
    });
  } catch (e) { return ''; }
}

export function abschiedBetreff(tier) {
  return tier === 'community'
    ? 'Schade, dass du gehst 💛'
    : 'Schade, dass du gehst — die Tür bleibt offen 💛';
}

/* 16.12.2026: im schlichten Newsletter-Design (api/_mail-design.js).
   Texte unveraendert; keine farbigen Kaesten mehr, kein eigener Fuss. */
export function abschiedHtml(vorname, tier, bisDatum) {
  const vRoh = (vorname || '').trim().split(' ')[0] || 'du';
  const istCommunity = tier === 'community';
  const bis = esc(bisDatum || '');

  const kasten = istCommunity
    ? karte(
        etikett('Falls du eigentlich sprechen wolltest') + '<br>' +
        '<b>Mit Premium redest du jeden Tag.</b><br>' +
        `Community war Lesen, Üben, Material. Premium ist der Sprechclub:
              <strong>jeden Tag LIVE-Unterricht mit einem Lehrer</strong>, so oft du willst,
              ohne Guthaben, in kleinen Gruppen nach Niveau. Genau das, wovor die
              meisten Angst haben — und was als Einziges wirklich hilft.`) +
      knopf('Premium ansehen →', `${SEITE}/preise`) +
      absatz('Der Sprechclub startet am 1. November.', `font-size:14px;color:${FARBE.grau}`)
    : karte(`Dein Fortschritt bleibt gespeichert — deine Materialien, deine Stunden, alles.
            Wenn du zurückkommst, ist es sofort wieder da. Kein Neuanfang.`) +
      knopf('Wieder dabei sein →', `${SEITE}/preise`);

  return rahmen({
    vorschau: 'Schade, dass du gehst',
    titelTag: 'Schade, dass du gehst',
    inhalt:
      titel(`Schade, dass du gehst, ${vRoh}.`) +
      absatz(`Deine Mitgliedschaft ist ${bis ? 'am <strong>' + bis + '</strong> ' : ''}ausgelaufen,
      und damit ist die Plattform für dich zu. Danke, dass du dabei warst — wirklich.
      ${istCommunity ? '' : 'Ich hoffe, du hast etwas mitgenommen.'}`) +
      kasten +
      absatz(`Und falls du gegangen bist, weil etwas nicht gepasst hat: schreib mir einfach zurück.
      Ich lese jede Mail selbst.`) +
      absatz('Alles Gute für dein Deutsch 💛<br>Julia'),
  });
}
