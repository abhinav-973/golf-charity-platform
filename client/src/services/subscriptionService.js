import { supabase } from '../lib/supabase'

export const subscriptionService = {
  async createCheckoutSession(plan) {
    // DEMO MODE: No actual Stripe integration
    console.log('Creating checkout session for plan:', plan)
    
    // Return mock URL - will be handled in component
    return '/subscription?demo=true'
  },

  // Activate subscription directly (DEMO MODE)
  async activateSubscription(userId, plan) {
    try {
      const endDate = plan === 'yearly' 
        ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) 
        : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

      const { data, error } = await supabase
        .from('profiles')
        .update({
          subscription_status: 'active',
          subscription_plan: plan,
          subscription_end_date: endDate.toISOString(),
        })
        .eq('id', userId)
        .select()
        .single()
      
      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Subscription activation error:', error)
      return { data: null, error: error.message }
    }
  },

  // Update subscription status (called by webhook in production)
  async updateSubscriptionStatus(userId, status, plan, endDate, stripeIds = {}) {
    const { data, error } = await supabase
      .from('profiles')
      .update({
        subscription_status: status,
        subscription_plan: plan,
        subscription_end_date: endDate,
        stripe_customer_id: stripeIds.customerId || null,
        stripe_subscription_id: stripeIds.subscriptionId || null
      })
      .eq('id', userId)
    
    return { data, error }
  },

  // Check if subscription is active
  async isSubscriptionActive(userId) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('subscription_status, subscription_end_date')
        .eq('id', userId)
        .single()
      
      if (error) return false
      
      const isActive = data.subscription_status === 'active' && 
                       new Date(data.subscription_end_date) > new Date()
      
      return isActive
    } catch {
      return false
    }
  },

  // Cancel subscription
  async cancelSubscription(userId) {
    const { error } = await supabase
      .from('profiles')
      .update({
        subscription_status: 'cancelled',
      })
      .eq('id', userId)
    
    return { error }
  }
}