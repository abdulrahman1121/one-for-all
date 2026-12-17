import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>A hand-picked learning hub</p>
        <h1 className={styles.title}>
          Learning sites, <span className={styles.highlight}>all in one place.</span>
        </h1>
        <p className={styles.subtitle}>
          A hand-picked collection of sites for learning math, driving, science and more. Open a
          card for a quick look, then visit in a new tab.
        </p>
        <a className={styles.button} href="#categories">
          Browse the sites ↓
        </a>
      </div>
    </section>
  )
}
