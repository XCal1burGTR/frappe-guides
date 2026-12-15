import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const versions = [
  {
    v: '16',
    badge: 'Latest',
    os: 'Ubuntu 24.04 LTS',
    stack: ['Python 3.14', 'Node 24', 'MariaDB 11.8'],
    dev: '/frappe-16/development',
    prod: '/frappe-16/production',
  },
  {
    v: '15',
    os: 'Ubuntu 24.04 LTS',
    stack: ['Python 3.12', 'Node 18', 'MariaDB 10.11'],
    dev: '/frappe-15/development',
    prod: '/frappe-15/production',
  },
  {
    v: '14',
    os: 'Ubuntu 22.04 LTS',
    stack: ['Python 3.10', 'Node 16', 'MariaDB 10.6'],
    dev: '/frappe-14/development',
    prod: '/frappe-14/production',
  },
];

export default function Landing() {
  return (
    <>
      <section className={styles.hero}>
        <p className={styles.kicker}>Frappe &amp; ERPNext on Ubuntu</p>
        <h1 className={styles.title}>Install and run Frappe, the right way for your version</h1>
        <p className={styles.lead}>
          Step-by-step guides for Frappe Framework and ERPNext 14, 15 and 16. Each version has a
          development setup and a production setup with nginx, supervisor, multitenancy and SSL.
        </p>
        <div className={styles.actions}>
          <Link className="button button--primary button--lg" to="/frappe-16/development">
            Start with Frappe 16
          </Link>
          <Link className="button button--secondary button--lg" to="/frappe-15/development">
            Frappe 15 guide
          </Link>
        </div>
      </section>

      <section className={styles.grid} aria-label="Guides by Frappe version">
        {versions.map((x) => (
          <article key={x.v} className={styles.card}>
            <header className={styles.cardHead}>
              <h2 className={styles.cardTitle}>Frappe {x.v}</h2>
              {x.badge && <span className={styles.badge}>{x.badge}</span>}
            </header>
            <p className={styles.os}>{x.os}</p>
            <ul className={styles.stack}>
              {x.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className={styles.links}>
              <Link className={styles.linkPrimary} to={x.dev}>
                Development setup
              </Link>
              <Link className={styles.linkSecondary} to={x.prod}>
                Production setup
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
