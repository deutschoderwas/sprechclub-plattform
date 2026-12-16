// ============================================================
//  _wochenplan-neu-mail.js — "Es gibt jetzt mehr Unterricht"
//
//  Julia, 1.11.2026: "Bitte schicke den Premium-Mitgliedern die
//  Aktualisierung, dass wir jetzt mehr Unterricht haben, und schick
//  den neuen Wochenplan."
//
//  Der Plan im Mailtext wird NICHT von Hand geschrieben, sondern aus
//  der Datenbank gerechnet und von api/wochenplan-neu.js hereingereicht.
//  Auf der Sprechclub-Seite stand der Plan einmal von Hand abgeschrieben
//  da und war falsch (17:30, die es nie gab). In einer Mail an
//  hundert Leute faellt so etwas niemandem mehr auf, bis jemand
//  umsonst wartet.
//
//  Ton wie in der Buchungsanleitung: ganze Saetze, Wir-Form, und am
//  Ende "Wir lesen alle Nachrichten und beantworten sie." + Gruss.
//  Aussehen seit 16.12.2026: schlicht wie der Newsletter (_mail-design.js).
// ============================================================

import { rahmen, titel, absatz, knopf, gruss, FARBE, SITE } from './_mail-design.js';

const FF = "Inter,'Segoe UI',Helvetica,Arial,sans-serif";

const E = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function vornameVon(name, email) {
  const n = String(name || '').trim();
  if (n) return n.split(/\s+/)[0];
  return String(email || '').split('@')[0] || 'du';
}

export function wochenplanBetreff() {
  return 'Mehr Stunden im Sprechclub — dein neuer Wochenplan';
}

/**
 * @param plan [{ tag:'Montag', fokus:'Freie Sprechstunde', zeiten:['09:00','10:00','19:00','20:00'] }, ...]
 */
export function wochenplanHtml(name, email, plan) {
  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher.
     Tabelle bleibt, nur mit duennen grauen Linien. */
  const v = E(vornameVon(name, email));
  const zelle = `border-bottom:1px solid #E5E7EB;font-family:${FF}`;

  const zeilen = (plan || []).map((t) => `
    <tr>
      <td valign="top" style="padding:11px 10px 11px 0;${zelle};
                 font-size:16px;font-weight:700;color:${FARBE.ink};white-space:nowrap">${E(t.tag)}</td>
      <td valign="top" style="padding:11px 10px;${zelle};
                 font-size:15px;color:${FARBE.grau}">${E(t.fokus)}</td>
      <td valign="top" align="right" style="padding:11px 0 11px 10px;${zelle};
                 font-size:16px;font-weight:700;color:${FARBE.ink};white-space:nowrap">${t.zeiten.map(E).join(' &middot; ')}</td>
    </tr>`).join('');

  return rahmen({
    vorschau: 'Neue Zeiten: morgens um 10, abends um 18 und um 20 Uhr.',
    inhalt: titel('Es gibt jetzt mehr Stunden')
      + absatz(`Hallo ${v}, die Abendstunden waren in den ersten Tagen so schnell voll, dass einige von euch
      keinen Platz mehr bekommen haben. Deshalb haben wir den Plan erweitert: Es gibt jetzt
      <b>morgens um 10 Uhr</b> zus&auml;tzliche Stunden und abends welche <b>um 18 und um 20 Uhr</b>.
      Das Thema ist an einem Tag immer dasselbe &mdash; du suchst dir nur die Uhrzeit aus, die dir passt.`)
      + `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 22px 0">${zeilen}</table>`
      + knopf('Stunde aussuchen', `${SITE}/schuelerbereich#kalender`)
      /* Julia, 1.11.2026: "Nenne die Zahl nicht, sag die Plätze
         sind begrenzt." Eine genannte Zahl laedt zum Nachrechnen
         ein ("warum waren da gestern 26 drin?") und bindet uns
         fest, falls wir sie einmal aendern. */
      + absatz('<b>Zwei Dinge, die du wissen solltest</b>', 'margin-bottom:6px')
      + absatz(`Die Pl&auml;tze sind <b>begrenzt</b>. Ist eine Stunde voll, steht im Wochenplan rot
          &bdquo;ausgebucht&ldquo; &mdash; dann nimm einfach eine andere Uhrzeit am selben Tag, das Thema ist dasselbe.
          Und es w&auml;re toll, wenn du eine gebuchte Stunde stornierst, falls du doch nicht kommen kannst.
          Dann wird der Platz f&uuml;r jemand anderen frei.`)
      + absatz(`Wenn dir eine Uhrzeit fehlt, schreib uns einfach &mdash; wir schauen, ob wir sie einrichten k&ouml;nnen.
    Wir lesen alle Nachrichten und beantworten sie.`)
      + absatz('Bis bald im Club,')
      + gruss(),
  });
}
