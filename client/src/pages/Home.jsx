import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Home.module.css'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className={styles.hero}>
      <div className={styles.heroContent}>
        {/* Navigation */}
        <nav className={styles.nav}>
          <div className={styles.navContainer}>
            <h1 className={styles.logo}>Golf Charity</h1>
            <div className={styles.navButtons}>
              {user ? (
                <>
                  <Link to="/dashboard" className={styles.btnWhite}>
                    Dashboard
                  </Link>
                  <Link to="/admin" className={styles.btnGlassy}>
                    Admin
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/login" className={styles.btnGhost}>
                    Sign In
                  </Link>
                  <Link to="/signup" className={styles.btnWhite}>
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className={styles.heroMain}>
          <h1 className={styles.heroTitle}>
            Your Golf Game.
            <br />
            <span className={styles.heroTitleAccent}>Their Future.</span>
          </h1>

          <p className={styles.heroSubtitle}>
            Play the game you love. Win prizes. Change lives.
            <br />
            <strong>Every round supports the causes that matter.</strong>
          </p>

          <div className={styles.heroCta}>
            <Link to={user ? "/dashboard" : "/signup"} className={styles.btnPrimary}>
              {user ? "Go to Dashboard" : "Start Playing for Good"}
            </Link>
            <Link to="/subscribe" className={styles.btnSecondary}>
              View Plans
            </Link>
          </div>

          {/* Stats */}
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>£50,000+</div>
              <div className={styles.statLabel}>Raised for Charity</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>2,500+</div>
              <div className={styles.statLabel}>Golfers Playing</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>5</div>
              <div className={styles.statLabel}>Partner Charities</div>
            </div>
          </div>

          {/* How It Works */}
          <div className={styles.howItWorks}>
            <h2 className={styles.sectionTitle}>How It Works</h2>
            <div className={styles.steps}>
              <div className={styles.stepCard}>
                <div className={`${styles.stepIcon} ${styles.stepIconPurple}`}>1</div>
                <h3 className={styles.stepTitle}>Play Golf</h3>
                <p className={styles.stepDescription}>
                  Subscribe and enter your latest Stableford scores. Just 5 scores to participate in monthly draws.
                </p>
              </div>

              <div className={styles.stepCard}>
                <div className={`${styles.stepIcon} ${styles.stepIconOrange}`}>2</div>
                <h3 className={styles.stepTitle}>Win Prizes</h3>
                <p className={styles.stepDescription}>
                  Monthly draws match your scores to winning numbers. Match 3, 4, or 5 to win up to £10,000!
                </p>
              </div>

              <div className={styles.stepCard}>
                <div className={`${styles.stepIcon} ${styles.stepIconGreen}`}>3</div>
                <h3 className={styles.stepTitle}>Change Lives</h3>
                <p className={styles.stepDescription}>
                  10-100% of your subscription supports your chosen charity. You decide the impact you make.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className={styles.ctaSection}>
            <h2 className={styles.ctaTitle}>Ready to Make a Difference?</h2>
            <p className={styles.ctaSubtitle}>
              Join thousands of golfers playing for good
            </p>
            <Link to={user ? "/dashboard" : "/signup"} className={styles.ctaButton}>
              Get Started Today
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}