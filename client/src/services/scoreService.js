import { supabase } from '../lib/supabase'

export const scoreService = {
  // Get user's latest 5 scores
  async getScores(userId) {
    try {
      const { data, error } = await supabase
        .from('golf_scores')
        .select('*')
        .eq('user_id', userId)
        .order('date_played', { ascending: false })
        .limit(5)

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Error fetching scores:', error)
      return { data: null, error: error.message }
    }
  },

  // Add new score (trigger auto-deletes oldest if > 5)
  async addScore(userId, score, datePlayed) {
    try {
      // Validation
      if (score < 1 || score > 45) {
        throw new Error('Score must be between 1 and 45')
      }

      const { data, error } = await supabase
        .from('golf_scores')
        .insert({
          user_id: userId,
          score: parseInt(score),
          date_played: datePlayed
        })
        .select()
        .single()

      if (error) throw error

      // Fetch updated scores list
      const { data: updatedScores } = await this.getScores(userId)
      return { data: updatedScores, error: null }
    } catch (error) {
      console.error('Error adding score:', error)
      return { data: null, error: error.message }
    }
  },

  // Get count of user's scores
  async getScoreCount(userId) {
    try {
      const { count, error } = await supabase
        .from('golf_scores')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)

      if (error) throw error
      return { count, error: null }
    } catch (error) {
      return { count: 0, error: error.message }
    }
  },

  // Check if user has 5 scores (required for draw participation)
  async hasRequiredScores(userId) {
    const { count } = await this.getScoreCount(userId)
    return count >= 5
  }
}