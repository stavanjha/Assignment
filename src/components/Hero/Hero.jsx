import styles from './Hero.module.css';
import avatar1 from '../../assets/avatar-1.svg';
import avatar2 from '../../assets/avatar-2.svg';
import avatar3 from '../../assets/avatar-3.svg';

function Hero() {
  return (
    <section className={styles.hero} id="product">
      <div className={styles.heroGrid}>
        <div className={styles.heroCopy}>
          <span className={styles.badge}>Collaborative workflow for high-performing teams</span>
          <h1>Build better products faster with unified teamwork.</h1>
          <p>
            NovaFlow helps teams align, ship faster, and keep every stakeholder engaged through smart
            automation, polished workflows, and collaboration tools designed for modern SaaS teams.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryCta} href="#demo">Start free trial</a>
            <a className={styles.secondaryCta} href="#features">See features</a>
          </div>
          <div className={styles.trustBar}>
            <span>Trusted by 1,200+ teams</span>
            <div className={styles.avatarRow}>
              <img src={avatar1} alt="Avatar placeholder" />
              <img src={avatar2} alt="Avatar placeholder" />
              <img src={avatar3} alt="Avatar placeholder" />
            </div>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.glowCircle} />
          <div className={styles.heroCard}>
            <div className={styles.cardHeader}>
              <div>
                <p>Project launch</p>
                <h2>Campaign briefing ready</h2>
              </div>
              <div className={styles.statusBadge}>Live</div>
            </div>
            <div className={styles.taskList}>
              <div>
                <p>Design review</p>
                <span>Completed</span>
              </div>
              <div>
                <p>Content planning</p>
                <span>In progress</span>
              </div>
            </div>
            <div className={styles.floatingAvatars}>
              <img src={avatar1} alt="Team profile" />
              <img src={avatar2} alt="Team profile" />
              <img src={avatar3} alt="Team profile" />
            </div>
          </div>
          <div className={styles.accentCircle} />
          <div className={styles.accentRing} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
