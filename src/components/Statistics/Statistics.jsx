import styles from './Statistics.module.css';

const statItems = [
  { value: '98%', label: 'Customer satisfaction' },
  { value: '24/7', label: 'Support availability' },
  { value: '28%', label: 'Faster launch cycles' },
];

function Statistics() {
  return (
    <section className={styles.statistics}>
      <div className={styles.wrapper}>
        <div className={styles.intro}>
          <p className={styles.caption}>Numbers that show impact</p>
          <h2>Trusted by fast-moving product teams worldwide.</h2>
          <p>From planning to launch, NovaFlow helps teams coordinate every handoff, milestone, and decision.</p>
        </div>
        <div className={styles.statGrid}>
          {statItems.map((item) => (
            <div key={item.label} className={styles.statCard}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Statistics;
