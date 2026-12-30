import React from 'react'
import styles from './Navbar.module.css'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className={styles.nav}>
      <h2>Mariam Pefumes</h2>
   <div className={styles.links}>
       <Link to="/">Home</Link>
       <Link to="/about">About</Link>
       <Link to="/products">Products</Link>
   </div>
    </nav>
  )
}

export default Navbar