import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../lib/supabase'
import { charityService } from '../../services/charityService'
import styles from './CharitySelector.module.css'

export default function CharitySelector() {
  const { user } = useAuth()
  const [charities, setCharities] = useState([])
  const [selectedCharity, setSelectedCharity] = useState(null)
  const [percentage, setPercentage] = useState(10)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (user) {
      fetchProfile()
      fetchCharities()
    }
  }, [user])

  const fetchProfile = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()
    
    setProfile(data)
    if (data?.selected_charity_id) {
      setSelectedCharity(data.selected_charity_id)
      setPercentage(data.charity_percentage || 10)
    }
  }

  const fetchCharities = async () => {
    const { data } = await charityService.getCharities()
    setCharities(data || [])
    setLoading(false)
  }

  const handleSave = async () => {
    if (!selectedCharity) {
      setMessage('error:Please select a charity')
      return
    }

    setSaving(true)
    setMessage('')

    const { error } = await charityService.selectCharity(
      user.id,
      selectedCharity,
      percentage
    )

    if (error) {
      setMessage('error:Error saving selection')
    } else {
      setMessage('success:Charity selection saved!')
      setTimeout(() => setMessage(''), 3000)
    }
    setSaving(false)
  }

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading...</div>
  }

  const [messageType, messageText] = message.split(':')

  return (
    <div>
      <div className={styles.header}>
        <h2 className={styles.title}>💝 Support a Charity</h2>
        <p className={styles.subtitle}>Choose which charity receives a portion of your subscription</p>
      </div>

      <div className={styles.charityGrid}>
        {charities.map((charity) => (
          <div
            key={charity.id}
            onClick={() => setSelectedCharity(charity.id)}
            className={`${styles.charityCard} ${selectedCharity === charity.id ? styles.charityCardSelected : ''}`}
          >
            {charity.featured && (
              <span className={styles.featuredBadge}>
                ⭐ Featured
              </span>
            )}
            <h3 className={styles.charityName}>{charity.name}</h3>
            <p className={styles.charityDescription}>{charity.description}</p>
            {charity.total_raised > 0 && (
              <p className={styles.charityRaised}>
                £{Number(charity.total_raised).toLocaleString()} raised
              </p>
            )}
          </div>
        ))}
      </div>

      <div className={styles.sliderSection}>
        <label className={styles.sliderLabel}>
          Donation Percentage (Minimum 10%)
        </label>
        <div className={styles.sliderControl}>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={percentage}
            onChange={(e) => setPercentage(parseInt(e.target.value))}
            className={styles.slider}
          />
          <span className={styles.percentageDisplay}>
            {percentage}%
          </span>
        </div>
        <p className={styles.sliderInfo}>
          {percentage}% of your £10 monthly subscription = <strong>£{((10 * percentage) / 100).toFixed(2)}/month</strong> goes to charity
        </p>
      </div>

      <button
        onClick={handleSave}
        disabled={saving || !selectedCharity}
        className={styles.btnSave}
      >
        {saving ? 'Saving...' : 'Save Charity Selection'}
      </button>

      {message && (
        <div className={`${styles.message} ${messageType === 'success' ? styles.messageSuccess : styles.messageError}`}>
          {messageType === 'success' ? '✓ ' : '✗ '}{messageText}
        </div>
      )}
    </div>
  )
}