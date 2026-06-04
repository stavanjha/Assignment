import styles from './Testimonials.module.css';
import avatar1 from '../../assets/avatar-1.svg';
import avatar2 from '../../assets/avatar-2.svg';
import avatar3 from '../../assets/avatar-3.svg';

const reviews = [
  {
    quote: 'NovaFlow gave our product team one source of truth. Communication now moves faster and launches are more predictable.',
    name: 'Mia Torres',
    role: 'Head of Product, Nimbus',
    avatar: avatar1,
  },
  {
    quote: 'The mix of task automation and collaboration tools feels intentionally simple. Our team is finally aligned.',
    name: 'Liam Chen',
    role: 'Operations Lead, Thrive Labs',
    avatar: avatar2,
  },
  {
    quote: 'We cut meeting volume by 35% and still stay synchronized across design, marketing, and engineering.',
    name: 'Ava Patel',
    role: 'Growth Director, Crisp',
    avatar: avatar3,
  },
];

function Testimonials() {
  return (
    <section className={styles.testimonials} id="resources">
      <div className={styles.headerGroup}>
        <p className={styles.overline}>Customer stories</p>
        <h2>What teams love about NovaFlow.</h2>
      </div>
      <div className={styles.cardGrid}>
        {reviews.map((item) => (
          <article key={item.name} className={styles.reviewCard}>
            <p>{item.quote}</p>
            <div className={styles.profileRow}>
              <img src={item.avatar} alt={`${item.name} avatar`} />
              <div>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
