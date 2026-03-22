import { createClient } from '@supabase/supabase-js'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // Use service role for admin access
)

export const config = {
  api: {
    bodyParser: false, // Stripe needs raw body
  },
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const sig = req.headers['stripe-signature']
  let event

  try {
    const rawBody = await buffer(req)
    event = stripe.webhooks.constructEvent(
      rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    )
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  // Handle checkout.session.completed
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    const userId = session.client_reference_id
    
    await supabase
      .from('profiles')
      .update({
        subscription_status: 'active',
        stripe_customer_id: session.customer,
        stripe_subscription_id: session.subscription,
        subscription_plan: session.metadata.plan,
        subscription_end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      })
      .eq('id', userId)
  }

  // Handle subscription.deleted
  if (event.type === 'customer.subscription.deleted') {
    const subscription = event.data.object
    
    await supabase
      .from('profiles')
      .update({ subscription_status: 'cancelled' })
      .eq('stripe_subscription_id', subscription.id)
  }

  res.json({ received: true })
}

async function buffer(req) {
  const chunks = []
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
  }
  return Buffer.concat(chunks)
}