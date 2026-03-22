import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import styles from './Admin.module.css'

export default function Admin() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [activeTab, setActiveTab] = useState('users')
  const [users, setUsers] = useState([])
  const [charities, setCharities] = useState([])
  const [draws, setDraws] = useState([])
  const [loading, setLoading] = useState(true)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    if (user && !isInitialized) {
      checkAdminAndFetchData()
    }
  }, [user, isInitialized])

  const checkAdminAndFetchData = async () => {
    const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
    if (!data || data.role !== 'admin') {
      alert('Access Denied')
      navigate('/dashboard')
      return
    }
    setProfile(data)
    await fetchData()
    setIsInitialized(true)
  }

  const fetchData = async () => {
    setLoading(true)
    const { data: usersData } = await supabase.from('profiles').select('*').order('created_at', { ascending: false })
    setUsers(usersData || [])
    const { data: charitiesData } = await supabase.from('charities').select('*').order('featured', { ascending: false })
    setCharities(charitiesData || [])
    const { data: drawsData } = await supabase.from('draws').select('*').order('created_at', { ascending: false })
    setDraws(drawsData || [])
    setLoading(false)
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  const runDraw = async () => {
    if (!confirm('Run monthly draw?')) return
    const numbers = []
    while (numbers.length < 5) {
      const num = Math.floor(Math.random() * 45) + 1
      if (!numbers.includes(num)) numbers.push(num)
    }
    numbers.sort((a, b) => a - b)
    const { count } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('subscription_status', 'active')
    const totalRevenue = count * 10
    const prizePool = totalRevenue * 0.60
    await supabase.from('draws').insert({
      draw_date: new Date().toISOString().split('T')[0],
      numbers,
      status: 'completed',
      total_prize_pool: prizePool,
      prize_five_match: prizePool * 0.40,
      prize_four_match: prizePool * 0.35,
      prize_three_match: prizePool * 0.25,
      participant_count: count
    })
    fetchData()
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <h1>Admin Panel</h1>
            <p>Logged in as: {user.email}</p>
          </div>
          <div className={styles.headerButtons}>
            <button onClick={() => navigate('/dashboard')} className={styles.btnSecondary}>Dashboard</button>
            <button onClick={handleSignOut} className={styles.btnDanger}>Sign Out</button>
          </div>
        </div>
      </header>

      <div className={styles.tabs}>
        <div className={styles.tabsContainer}>
          {['users', 'draws', 'charities'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <main className={styles.main}>
        {activeTab === 'users' && (
          <div>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Users ({users.length})</h2>
            </div>
            <div className={styles.table}>
              <table className={styles.tableElement}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Subscription</th>
                    <th>Role</th>
                    <th>Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`${styles.badge} ${user.subscription_status === 'active' ? styles.badgeSuccess : styles.badgeWarning}`}>
                          {user.subscription_status}
                        </span>
                      </td>
                      <td>{user.role}</td>
                      <td>{new Date(user.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'draws' && (
          <div>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Monthly Draws</h2>
              <button onClick={runDraw} className={styles.btnPrimary}>🎰 Run New Draw</button>
            </div>
            {draws.length === 0 ? (
              <div className={styles.emptyState}>
                <p className={styles.emptyText}>No draws yet</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {draws.map((draw) => (
                  <div key={draw.id} className={styles.drawCard}>
                    <div className={styles.drawHeader}>
                      <div>
                        <div className={styles.drawTitle}>{new Date(draw.draw_date).toLocaleDateString('en-GB')}</div>
                        <div className={styles.drawSubtitle}>Participants: {draw.participant_count}</div>
                      </div>
                      <span className={`${styles.badge} ${styles.badgeSuccess}`}>{draw.status}</span>
                    </div>
                    <div className={styles.numbers}>
                      {draw.numbers.map((num, idx) => (
                        <div key={idx} className={styles.numberBall}>{num}</div>
                      ))}
                    </div>
                    <div className={styles.prizeGrid}>
                      <div className={styles.prizeItem}>
                        <p>Total Pool</p>
                        <p>£{Number(draw.total_prize_pool).toFixed(2)}</p>
                      </div>
                      <div className={styles.prizeItem}>
                        <p>5-Match</p>
                        <p style={{ color: '#059669' }}>£{Number(draw.prize_five_match).toFixed(2)}</p>
                      </div>
                      <div className={styles.prizeItem}>
                        <p>Jackpot</p>
                        <p>£{Number(draw.jackpot_amount || 0).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'charities' && (
          <div>
            <h2 className={styles.sectionTitle}>Charities ({charities.length})</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
              {charities.map((charity) => (
                <div key={charity.id} className={styles.charityCard}>
                  <div className={styles.charityHeader}>
                    <div>
                      {charity.featured && <span className={`${styles.badge} ${styles.badgeWarning}`}>⭐ Featured</span>}
                      <h3 className={styles.charityName}>{charity.name}</h3>
                      <p className={styles.charityDescription}>{charity.description}</p>
                    </div>
                    <p className={styles.charityRaised}>£{Number(charity.total_raised || 0).toLocaleString()} raised</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}