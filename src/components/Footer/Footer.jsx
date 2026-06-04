import styles from './Footer.module.css';

const links = [
  { label: 'Pricing', href: '#pricing' },
  { label: 'Docs', href: '#resources' },
  { label: 'Company', href: '#company' },
  { label: 'Contact', href: '#demo' },
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div>
          <p className={styles.brand}>NovaFlow</p>
          <p className={styles.copy}>Designed for modern teams who ship with confidence.</p>
        </div>
        <nav className={styles.linkGroup}>
          {links.map((link) => (
            <a key={link.label} href={link.href}>{link.label}</a>
          ))}
        </nav>
      </div>
      <div className={styles.bottomBar}>
        <span>© 2026 NovaFlow. All rights reserved.</span>
        <span>Privacy · Terms</span>
      </div>
    </footer>
  );
}

export default Footer;
