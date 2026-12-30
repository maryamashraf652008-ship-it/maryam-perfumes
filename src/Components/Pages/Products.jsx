import { useState } from 'react'
import Card from '../Card/Card'
import styles from './pages.module.css'

function Products() {
  const [products] = useState([
    { id: 1, name: 'Rose Noir', price: 450, image: '/p1.jfif' },
    { id: 2, name: 'Golden Oud', price: 600, image: '/p2.jfif' },
    { id: 3, name: 'Velvet Night', price: 520, image: '/p3.jfif' },
    { id: 4, name: 'Amber Dream', price: 480, image: '/p4.jfif' },
    { id: 5, name: 'Pink Blossom', price: 390, image: '/p5.jfif' },
    { id: 6, name: 'Dark Musk', price: 650, image: '/p6.jfif' },
    { id: 7, name: 'Soft Petal', price: 410, image: '/p7.jfif' },
    { id: 8, name: 'Silver Mist', price: 530, image: '/p8.jfif' },
    { id: 9, name: 'Sweet Glow', price: 350, image: '/p9.jfif' },
    { id: 10, name: 'Miss Rose', price: 700, image: '/p10.jfif' },
    { id: 11, name: 'Royal You', price: 720, image: '/p11.jfif' },
    { id: 12, name: 'Crimson Silk', price: 460, image: '/p1.jfif' },
    { id: 13, name: 'White Lily', price: 430, image: '/p2.jfif' },
    { id: 14, name: 'Midnight Oud', price: 680, image: '/p3.jfif' },
    { id: 15, name: 'Honey Gold', price: 500, image: '/p4.jfif' },
    { id: 16, name: 'Blush Garden', price: 380, image: '/p5.jfif' },
    { id: 17, name: 'Black Orchid', price: 640, image: '/p6.jfif' },
    { id: 18, name: 'Peach Rose', price: 420, image: '/p7.jfif' },
    { id: 19, name: 'Ice Crystal', price: 560, image: '/p8.jfif' },
    { id: 20, name: 'Candy Pearl', price: 340, image: '/p9.jfif' }
  ])

  return (
    <div>
      <h1>Our Frgrances</h1>
      <div className={styles.grid}>
        {products.map((p) => (
          <Card key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}

export default Products