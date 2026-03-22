import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import ScoreEntry from '../components/scores/scoreEntry.jsx'
import CharitySelector from '../components/charity/CharitySelector'
import styles from './Dashboard.module.css'

export default function Dashboard() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchProfile()
    }
  }, [user])

  const fetchProfile = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()
    
    setProfile(data)
    setLoading(false)
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '3rem', height: '3rem', border: '3px solid #e5e7eb', borderTop: '3px solid #6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      </div>
    )
  }

  const subscriptionStatus = profile?.subscription_status || 'inactive'

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div>
            <h1 className={styles.logo}>Golf Charity</h1>
            <p className={styles.welcome}>Welcome back, {profile?.name || 'Golfer'}!</p>
          </div>
          <div className={styles.headerButtons}>
            <Link to="/" className={styles.btnSecondary}>
              Home
            </Link>
            {profile?.role === 'admin' && (
              <Link to="/admin" className={styles.btnPrimary}>
                Admin Panel
              </Link>
            )}
            <button onClick={handleSignOut} className={styles.btnDanger}>
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Subscription Warning */}
      {subscriptionStatus !== 'active' && (
        <div className={styles.warningBanner}>
          <div className={styles.warningContent}>
            <div className={styles.warningText}>
              <h3>⚠️ Subscription Required</h3>
              <p>Unlock all features and participate in monthly draws</p>
            </div>
            <Link to="/subscribe" className={styles.btnCharity}>
              Subscribe - £10/mo
            </Link>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={styles.main}>
        <div className={styles.grid}>
          
          {/* Profile Sidebar */}
          <div className={styles.profileCard}>
            <div className={styles.avatarSection}>
              <div className={styles.avatar}>
                {profile?.name?.charAt(0) || user.email.charAt(0).toUpperCase()}
              </div>
              <h2 className={styles.profileName}>{profile?.name || 'Golfer'}</h2>
              <p className={styles.profileEmail}>{user.email}</p>
            </div>

            <div className={styles.profileStats}>
              <div className={styles.statItem}>
                <label>Subscription</label>
                <span className={`${styles.badge} ${subscriptionStatus === 'active' ? styles.badgeSuccess : styles.badgeWarning}`}>
                  {subscriptionStatus === 'active' ? '✓ Active' : '⚠ Inactive'}
                </span>
              </div>

              {profile?.selected_charity_id && (
                <div className={styles.statItem}>
                  <label>Monthly Impact</label>
                  <div className={styles.impactCard}>
                    <div className={styles.impactAmount}>
                      £{((10 * (profile.charity_percentage || 10)) / 100).toFixed(2)}
                    </div>
                    <div className={styles.impactLabel}>to charity each month</div>
                  </div>
                </div>
              )}

              <div className={styles.statItem}>
                <label>Member Since</label>
                <div className={styles.memberSince}>
                  {new Date(profile?.created_at).toLocaleDateString('en-GB', {
                    month: 'long',
                    year: 'numeric'
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Content Cards */}
          <div className={styles.contentSection}>
            <div className={styles.card}>
              <ScoreEntry />
            </div>

            <div className={styles.card}>
              <CharitySelector />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}