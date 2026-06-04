import styles from './Features.module.css';

const featureItems = [
  {
    title: 'Real-time collaboration',
    description: 'Align cross-functional teams with a shared workspace, live comments, and quick approvals.',
  },
  {
    title: 'Insightful automation',
    description: 'Automate recurring workflows and keep every milestone on track without manual follow-ups.',
  },
  {
    title: 'Smart reporting',
    description: 'Visualize progress with dashboards that update automatically as teams complete work.',
  },
];

function Features() {
  return (
    <section className={styles.features} id="features">
      <div className={styles.headline}>
        <p className={styles.overline}>Feature highlights</p>
        <h2>Everything your team needs to move faster and stay aligned.</h2>
      </div>
      <div className={styles.cards}>
        {featureItems.map((item) => (
          <article key={item.title} className={styles.card}>
            <div className={styles.featureMark}>{item.title.charAt(0)}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Features;
