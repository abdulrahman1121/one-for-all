import styles from './Hero.module.css'

// The hero text is fixed copy, not generated from the data, so edit the words here.
export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Welcome</p>
        <h1 className={styles.title}>
          Pick a place. <span className={styles.highlight}>Start learning.</span>
        </h1>
        <p className={styles.subtitle}>
          Friendly, hand-picked sites for math, reading, driving and science.
        </p>
        <a className={styles.button} href="#categories">
          Let&rsquo;s go ↓
        </a>
      </div>
    </section>
  )
}
