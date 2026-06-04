import styles from './Newsletter.module.css';

function Newsletter() {
  return (
    <section className={styles.newsletter} id="newsletter">
      <div className={styles.card}>
        <div className={styles.copy}>
          <p className={styles.overline}>Stay in the loop</p>
          <h2>Get product insights, launch tips, and workflow best practices.</h2>
        </div>
        <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
          <input type="email" placeholder="Enter your work email" aria-label="Email address" />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;
