/* eslint-disable camelcase */
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler (req, res) {
  try {
    if (req.method !== "POST") return res.status(400);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "setup",
      success_url: "https://ioio.mx/success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "https://ioio.mx.com/cancel"
    });
    res.json(session);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
}
