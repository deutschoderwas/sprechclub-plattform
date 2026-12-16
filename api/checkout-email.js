// Gibt die E-Mail einer abgeschlossenen Stripe-Checkout-Session zurück (zum Vorausfüllen der Registrierung).
// GET /api/checkout-email?sid=cs_...  -> { email }
import Stripe from 'stripe';
import { jahresstartFakten } from './_jahresstart-start.js';
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') return res.status(204).end();
  const sid = (req.query && req.query.sid) || (req.body && req.body.sid) || '';
  if (!process.env.STRIPE_SECRET_KEY || !sid) return res.status(200).json({ email: '' });
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const ses = await stripe.checkout.sessions.retrieve(String(sid));
    const email = (ses.customer_details && ses.customer_details.email) || ses.customer_email || '';
    /* Jahresstart: die Erfolgsseite zeigt Start und naechste Abbuchung. */
    const md = ses.metadata || {};
    const js = md.aktion === 'jahresstart' ? jahresstartFakten(md.plan).zeile() : '';
    return res.status(200).json({ email, jahresstart: js });
  } catch (e) { return res.status(200).json({ email: '' }); }
}
