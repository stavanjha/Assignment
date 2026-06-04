import styles from './Navbar.module.css';

const links = ['Product', 'Solutions', 'Pricing', 'Resources'];

function Navbar() {
  return (
    <header className={styles.navbar}> 
      <div className={styles.brand}>NovaFlow</div>
      <nav className={styles.navLinks}>
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`}>
            {link}
          </a>
        ))}
      </nav>
      <div className={styles.actions}>
        <a href="#demo" className={styles.demoButton}>Book demo</a>
      </div>
    </header>
  );
}

export default Navbar;
