import { supabase } from '../lib/supabase.js'

export const charityService = {
  async getCharities() {
    try {
      const { data, error } = await supabase
        .from('charities')
        .select('*')
        .order('featured', { ascending: false })
        .order('name')

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error: error.message }
    }
  },

  async selectCharity(userId, charityId, percentage = 10) {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          selected_charity_id: charityId,
          charity_percentage: percentage
        })
        .eq('id', userId)

      if (error) throw error
      return { error: null }
    } catch (error) {
      return { error: error.message }
    }
  }
}