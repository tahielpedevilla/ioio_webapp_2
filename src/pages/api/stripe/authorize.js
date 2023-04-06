export default async function handler (req, res) {
  const url = `https://connect.stripe.com/oauth/authorize?response_type=code&client_id=${process.env.STRIPE_CLIENT_ID_E}&scope=read_write`;

  res.redirect(url);
}
