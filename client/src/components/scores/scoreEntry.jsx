import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { scoreService } from '../../services/scoreService.js'
import styles from './ScoreEntry.module.css'

export default function ScoreEntry() {
  const { user } = useAuth()
  const [scores, setScores] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [formData, setFormData] = useState({
    score: '',
    datePlayed: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    if (user) {
      fetchScores()
    }
  }, [user])

  const fetchScores = async () => {
    setLoading(true)
    const { data } = await scoreService.getScores(user.id)
    setScores(data || [])
    setLoading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setSubmitting(true)

    const { data, error } = await scoreService.addScore(
      user.id,
      formData.score,
      formData.datePlayed
    )

    if (error) {
      setError(error)
    } else {
      setScores(data || [])
      setSuccess('Score added successfully!')
      setFormData({
        score: '',
        datePlayed: new Date().toISOString().split('T')[0]
      })
      setTimeout(() => setSuccess(''), 3000)
    }
    setSubmitting(false)
  }

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading...</div>
  }

  return (
    <div>
      <div className={styles.header}>
        <h2 className={styles.title}>⛳ Golf Scores</h2>
        <p className={styles.subtitle}>Track your Stableford performance</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label>Stableford Score (1-45)</label>
            <input
              type="number"
              min="1"
              max="45"
              value={formData.score}
              onChange={(e) => setFormData({ ...formData, score: e.target.value })}
              required
              className={styles.input}
              placeholder="Enter score"
            />
          </div>

          <div className={styles.formGroup}>
            <label>Date Played</label>
            <input
              type="date"
              value={formData.datePlayed}
              onChange={(e) => setFormData({ ...formData, datePlayed: e.target.value })}
              max={new Date().toISOString().split('T')[0]}
              required
              className={styles.input}
            />
          </div>
        </div>

        <button type="submit" disabled={submitting} className={styles.btnSubmit}>
          {submitting ? 'Adding Score...' : 'Add Score'}
        </button>

        {error && (
          <div className={`${styles.alert} ${styles.alertError}`}>
            {error}
          </div>
        )}

        {success && (
          <div className={`${styles.alert} ${styles.alertSuccess}`}>
            ✓ {success}
          </div>
        )}
      </form>

      <div>
        <div className={styles.scoresHeader}>
          <h3 className={styles.scoresTitle}>
            Latest Scores ({scores.length}/5)
          </h3>
          {scores.length >= 5 && (
            <span className={styles.badge}>
              ✓ Draw Eligible
            </span>
          )}
        </div>

        {scores.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyText}>No scores yet. Add your first score!</p>
          </div>
        ) : (
          <div className={styles.scoresList}>
            {scores.map((scoreItem, index) => (
              <div key={scoreItem.id} className={styles.scoreItem}>
                <div className={styles.scoreCircle}>
                  <span className={styles.scoreNumber}>{scoreItem.score}</span>
                </div>
                <div>
                  <div className={styles.scoreDate}>
                    {new Date(scoreItem.date_played).toLocaleDateString('en-GB', {
                      weekday: 'short',
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </div>
                  <div className={styles.scoreLabel}>
                    {index === 0 ? 'Most Recent' : `${index + 1} ${index === 1 ? 'game' : 'games'} ago`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className={styles.infoBox}>
          <p className={styles.infoText}>
            <strong>ℹ️ How it works:</strong> Only your latest 5 scores are kept. 
            When you add a 6th score, the oldest is automatically removed. 
            Need 5 scores to participate in draws.
          </p>
        </div>
      </div>
    </div>
  )
}