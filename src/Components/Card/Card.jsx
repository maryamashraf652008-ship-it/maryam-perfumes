import styles from './Card.module.css'

function Card({ product }) {
  return (
    <div className={styles.card}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price} EGP</p>
    </div>
  )
}

export default Card