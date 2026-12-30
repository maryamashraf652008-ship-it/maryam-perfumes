import styles from './pages.module.css'

function Home() {
  return (
    <div className={styles.hero}>
      <img src="/p9.jfif" alt="Perfume" />
      <div className={styles.text}>
        <h1>Welcome to Mariam perfumes</h1>
        <p>Discover luxury fragrances that tell your story. Find your signature scent today.</p>
      </div>
    </div>
  )
}

export default Home