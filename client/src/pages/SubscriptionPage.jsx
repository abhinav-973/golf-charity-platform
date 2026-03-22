import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { subscriptionService } from '../services/subscriptionService'
import { Link } from 'react-router-dom'
import styles from './SubscriptionPage.module.css'

export default function SubscriptionPage() {
  const { user } = useAuth()
  const [isActive, setIsActive] = useState(false)
  const [loading, setLoading] = useState(true)
  const [checkoutLoading, setCheckoutLoading] = useState(false)

  useEffect(() => {
    if (user) {
      subscriptionService.isSubscriptionActive(user.id).then((status) => {
        setIsActive(status)
        setLoading(false)
      })
    }
  }, [user])

  const handleSubscribe = async () => {
    setCheckoutLoading(true)
    try {
      const { data, error } = await subscriptionService.activateSubscription(user.id, 'monthly')

      if (error) throw new Error(error)

      alert('✅ Subscription activated! (Demo mode - no actual payment)\n\nIn production, you would be redirected to Stripe checkout.')
      setIsActive(true)
    } catch (error) {
      console.error('Subscription error:', error)
      alert('Could not activate subscription. Please try again.')
    }
    setCheckoutLoading(false)
  }

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div>Loading...</div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.backLink}>
        <Link to="/dashboard">← Back to Dashboard</Link>
      </div>

      <div className={styles.card}>
        <div className={styles.header}>
          <h2 className={styles.title}>Pro Golfer Plan</h2>
          <p className={styles.subtitle}>Join the monthly draw & support charities</p>
        </div>

        <div className={styles.content}>
          <div className={styles.pricing}>
            <span className={styles.price}>£10</span>
            <span className={styles.period}>/month</span>
          </div>

          <ul className={styles.features}>
            <li className={styles.feature}>
              <span className={styles.featureIcon}>✓</span>
              <span>Automatic entry into monthly cash draws</span>
            </li>
            <li className={styles.feature}>
              <span className={styles.featureIcon}>✓</span>
              <span>Choose where your charity donation goes</span>
            </li>
            <li className={styles.feature}>
              <span className={styles.featureIcon}>✓</span>
              <span>Track your latest Stableford scores</span>
            </li>
          </ul>

          {isActive ? (
            <div className={styles.activeBadge}>
              Your subscription is currently active! 🎉
            </div>
          ) : (
            <button
              onClick={handleSubscribe}
              disabled={checkoutLoading}
              className={styles.btnSubscribe}
            >
              {checkoutLoading ? 'Activating...' : 'Subscribe Now'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}