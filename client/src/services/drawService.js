// src/services/drawService.js
import { supabase } from '../lib/supabase'

export const drawService = {
  // Generate random 5 numbers
  generateDrawNumbers() {
    const numbers = new Set()
    while (numbers.size < 5) {
      numbers.add(Math.floor(Math.random() * 45) + 1)
    }
    return Array.from(numbers).sort((a, b) => a - b)
  },

  // Calculate prize pool
  async calculatePrizePool() {
    // Count active subscribers
    const { count } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true })
      .eq('subscription_status', 'active')
    
    const monthlyFee = 10 // $10 per subscription
    const totalRevenue = count * monthlyFee
    const prizePoolPercent = 0.60 // 60% to prizes
    const totalPrizePool = totalRevenue * prizePoolPercent
    
    return {
      total: totalPrizePool,
      fiveMatch: totalPrizePool * 0.40,
      fourMatch: totalPrizePool * 0.35,
      threeMatch: totalPrizePool * 0.25,
      participantCount: count
    }
  },

  // Find winners for a draw
  async findWinners(drawNumbers) {
    // Get all active users with 5 scores
    const { data: users } = await supabase
      .from('profiles')
      .select('id')
      .eq('subscription_status', 'active')
    
    const winners = []
    
    for (const user of users) {
      // Get user's latest 5 scores
      const { data: scores } = await supabase
        .from('golf_scores')
        .select('score')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(5)
      
      if (scores.length < 5) continue
      
      const userNumbers = scores.map(s => s.score).sort((a, b) => a - b)
      const matches = drawNumbers.filter(num => userNumbers.includes(num))
      
      if (matches.length >= 3) {
        let matchType
        if (matches.length === 5) matchType = '5-match'
        else if (matches.length === 4) matchType = '4-match'
        else matchType = '3-match'
        
        winners.push({
          userId: user.id,
          matchType,
          userNumbers,
          matchedNumbers: matches
        })
      }
    }
    
    return winners
  },

  // Run complete draw (admin only)
  async runDraw() {
    const drawNumbers = this.generateDrawNumbers()
    const prizePool = await this.calculatePrizePool()
    const winners = await this.findWinners(drawNumbers)
    
    // Group winners by type
    const fiveMatch = winners.filter(w => w.matchType === '5-match')
    const fourMatch = winners.filter(w => w.matchType === '4-match')
    const threeMatch = winners.filter(w => w.matchType === '3-match')
    
    // Calculate individual prizes
    const prizes = {
      fiveMatch: fiveMatch.length > 0 ? prizePool.fiveMatch / fiveMatch.length : 0,
      fourMatch: fourMatch.length > 0 ? prizePool.fourMatch / fourMatch.length : 0,
      threeMatch: threeMatch.length > 0 ? prizePool.threeMatch / threeMatch.length : 0
    }
    
    const jackpotRollover = fiveMatch.length === 0 ? prizePool.fiveMatch : 0
    
    // Create draw record
    const { data: draw, error: drawError } = await supabase
      .from('draws')
      .insert({
        draw_date: new Date().toISOString().split('T')[0],
        numbers: drawNumbers,
        status: 'completed',
        total_prize_pool: prizePool.total,
        prize_five_match: prizes.fiveMatch,
        prize_four_match: prizes.fourMatch,
        prize_three_match: prizes.threeMatch,
        jackpot_amount: jackpotRollover,
        participant_count: prizePool.participantCount
      })
      .select()
      .single()
    
    if (drawError) return { error: drawError }
    
    // Create winner records
    for (const winner of winners) {
      let prize = 0
      if (winner.matchType === '5-match') prize = prizes.fiveMatch
      else if (winner.matchType === '4-match') prize = prizes.fourMatch
      else prize = prizes.threeMatch
      
      await supabase.from('winners').insert({
        draw_id: draw.id,
        user_id: winner.userId,
        match_type: winner.matchType,
        user_numbers: winner.userNumbers,
        matched_numbers: winner.matchedNumbers,
        prize_amount: prize
      })
    }
    
    return { 
      draw, 
      winners: {
        fiveMatch: fiveMatch.length,
        fourMatch: fourMatch.length,
        threeMatch: threeMatch.length
      },
      prizes,
      jackpotRollover
    }
  }
}