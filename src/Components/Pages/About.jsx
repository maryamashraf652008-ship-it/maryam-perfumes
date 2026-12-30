import styles from './pages.module.css'

function About() {
  return (
    <>
      <div className={styles.hero}>
        <div className={styles.text}>
          <h1>Our Story</h1>
          <p>Maryam Perfumes brings you the finest fragrances from around the world. Our goal is to help every customer find a scent that feels like home.</p>
        </div>
        <img src="/p6.jfif" alt="About" />
      </div>

      <div className={styles.hero}>
        <img src="/p4.jfif" alt="Quality" />
        <div className={styles.text}>
          <h2>Made With Love</h2>
          <p>Every perfume is chosen with care, so you get a scent that lasts and a memory that stays.</p>
        </div>
      </div>
    </>
  )
}

export default About