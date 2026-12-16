// ============================================================
//  GET /api/jahresstart-zahl -> { anzahl }
//
//  Julia 16.12.2026 (Marketing): echte Knappheit statt erfundener
//  Zahlen. Wie oft die Jahresstart-Coupons bei Stripe eingeloest
//  wurden (Monat + 6 Monate). Die Seite zeigt die Zahl erst ab 10.
//  5 Minuten im Vercel-Cache, damit nicht jeder Besuch Stripe fragt.
// ============================================================
import Stripe from 'stripe';
import { JAHRESSTART_COUPON } from './_tueren.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
  if (!process.env.STRIPE_SECRET_KEY) return res.status(200).json({ anzahl: 0 });
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    let anzahl = 0;
    for (const id of Object.values(JAHRESSTART_COUPON)) {
      try { const c = await stripe.coupons.retrieve(id); anzahl += Number(c.times_redeemed) || 0; } catch (e) {}
    }
    return res.status(200).json({ anzahl });
  } catch (e) {
    return res.status(200).json({ anzahl: 0 });
  }
}
