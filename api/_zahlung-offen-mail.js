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
const PORTAL = 'https://billing.stripe.com/p/login/cNi8wP2DQcez5av6Yd5Rm00';
const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));

export const ZAHLUNG_OFFEN_BETREFF = 'Deine Zahlung ist nicht durchgegangen – bitte kurz prüfen';

export function zahlungOffenHtml(name) {
  const vorname = esc(((name || '').trim().split(' ')[0]) || '');
  const hallo = vorname ? `Hallo ${vorname},` : 'Hallo,';
  return `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"></head><body style="margin:0;background:#FAF6EC;font-family:'Inter','Segoe UI',system-ui,sans-serif;color:#14181B">
<table role="presentation" width="100%" style="padding:24px 12px"><tr><td align="center">
<table role="presentation" width="600" style="max-width:600px;width:100%;background:#fff;border:1px solid #EADFC9;border-radius:18px;overflow:hidden">
<tr><td style="height:6px;background:linear-gradient(90deg,#14181B 0 25%,#D42A21 25% 50%,#FFCE00 50% 75%,#1B9BC0 75%)"></td></tr>
<tr><td style="padding:26px 32px 6px"><span style="font-weight:700;font-size:20px">deutsch<span style="color:#1B9BC0">oderwas</span></span></td></tr>
<tr><td style="padding:10px 32px 4px">
<h1 style="font-size:24px;line-height:1.25;margin:6px 0 14px">Deine Zahlung ist nicht durchgegangen</h1>
<p style="font-size:16px;line-height:1.6;margin:0 0 12px">${hallo}</p>
<p style="font-size:16px;line-height:1.6;margin:0 0 12px">die Abbuchung für deinen Sprechclub ist leider nicht durchgegangen – zum Beispiel, weil die Karte abgelaufen ist oder nicht genug Deckung hatte. Deshalb ist dein Zugang zur Plattform und zum Sprechclub gerade <b>pausiert</b>. Du bist nicht abgemeldet.</p>
<p style="font-size:16px;line-height:1.6;margin:0 0 6px"><b>So bist du schnell wieder dabei:</b></p>
<p style="font-size:16px;line-height:1.6;margin:0 0 14px">1. Öffne dein Kundenportal.<br>2. Melde dich mit deiner E-Mail-Adresse an und prüfe deine Karte – oder trag eine neue ein.</p>
</td></tr>
<tr><td align="center" style="padding:6px 32px 10px"><a href="${PORTAL}" style="display:inline-block;background:#FFCE00;color:#14181B;font-weight:700;font-size:16px;text-decoration:none;padding:14px 30px;border-radius:999px;border:2px solid #14181B">Karte prüfen</a></td></tr>
<tr><td style="padding:6px 32px 4px">
<p style="font-size:15px;line-height:1.6;margin:0 0 12px">Sobald die Zahlung durchgegangen ist, ist dein Zugang automatisch wieder offen – und du bekommst von uns eine Bestätigung. Wir versuchen die Abbuchung in den nächsten Tagen auch automatisch noch einmal.</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 18px">Fragen? Antworte einfach auf diese Mail.</p>
<p style="font-size:16px;line-height:1.6;margin:0 0 22px">Liebe Grüße<br><b>Julia &amp; deutschoderwas Team</b></p>
</td></tr>
<tr><td style="background:#14181B;padding:16px 32px;text-align:center"><p style="font-size:12px;color:#b9b9b9;margin:0">deutschoderwas · <a href="https://deutschoderwas.de/#impressum" style="color:#FFCE00;text-decoration:none">Impressum</a></p></td></tr>
</table></td></tr></table></body></html>`;
}
