import styles from './LandingPage.module.css';

function LandingPage() {
  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.card}>
          <h1>Welcome to Paradise Nursery</h1>
          <p>Discover a curated selection of plants, tools, and tips to grow your garden with confidence.</p>
          <button className={styles.cta}>Get Started</button>
        </div>
        <p className={styles.description}>
          Discover a curated selection of plants, tools, and tips to grow your garden with confidence.
        </p>
      </section>
    </main>
  );
}

export default LandingPage;