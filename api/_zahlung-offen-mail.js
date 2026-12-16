// ============================================================
//  "Deine Zahlung ist nicht durchgegangen"
//
//  Julia, 01.12.2026: "nicht sofort die Mail schicken dass man sich
//  verabschiedet, dann ist der Schueler verwirrt — erst schreiben,
//  dass die Zahlung nicht durchgegangen ist. Um die Plattform und den
//  Sprechclub zu nutzen bitte schauen, dass die Karte bei der
//  Abbuchung funktioniert."
//
//  Geht an Leute, deren Abo bei Stripe auf past_due / unpaid /
//  incomplete steht und deren Zugang der naechtliche Abgleich deshalb
//  pausiert. Keine Abschiedsmail, kein Eintrag auf der Lead-Liste.
//  Geht die Zahlung spaeter durch, oeffnet der Abgleich von allein und
//  der Webhook schickt Rechnung + "Danke, dass du weiterhin im Club bist".
// ============================================================
import { rahmen, titel, absatz, knopf, gruss } from './_mail-design.js';

const PORTAL = 'https://billing.stripe.com/p/login/cNi8wP2DQcez5av6Yd5Rm00';
const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));

export const ZAHLUNG_OFFEN_BETREFF = 'Deine Zahlung ist nicht durchgegangen – bitte kurz prüfen';

export function zahlungOffenHtml(name) {
  const vorname = esc(((name || '').trim().split(' ')[0]) || '');
  const hallo = vorname ? `Hallo ${vorname},` : 'Hallo,';
  /* 16.12.2026: Newsletter-Design (api/_mail-design.js). Text unverändert. */
  return rahmen({
    vorschau: 'Deine Zahlung ist nicht durchgegangen',
    grund: 'Du bekommst diese Mail, weil du Mitglied im deutschoderwas club bist.',
    inhalt: titel('Deine Zahlung ist nicht durchgegangen')
      + absatz(hallo)
      + absatz('die Abbuchung für deinen Sprechclub ist leider nicht durchgegangen – zum Beispiel, weil die Karte abgelaufen ist oder nicht genug Deckung hatte. Deshalb ist dein Zugang zur Plattform und zum Sprechclub gerade <b>pausiert</b>. Du bist nicht abgemeldet.')
      + absatz('<b>So bist du schnell wieder dabei:</b>', 'margin-bottom:6px')
      + absatz('1. Öffne dein Kundenportal.<br>2. Melde dich mit deiner E-Mail-Adresse an und prüfe deine Karte – oder trag eine neue ein.')
      + knopf('Karte prüfen', PORTAL)
      + absatz('Sobald die Zahlung durchgegangen ist, ist dein Zugang automatisch wieder offen – und du bekommst von uns eine Bestätigung. Wir versuchen die Abbuchung in den nächsten Tagen auch automatisch noch einmal.')
      + absatz('Fragen? Antworte einfach auf diese Mail.')
      + gruss(),
  });
}
