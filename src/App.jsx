import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'
import { Routes, Route } from 'react-router-dom'
import Home from './Components/Pages/Home'
import About from './Components/Pages/About'
import Products from './Components/Pages/Products'
function App() {
  return (
    <>
      <Navbar />
      <Routes>
         <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
         <Route path="/products" element={<Products />} />
     </Routes>
      <Footer />
    </>
  )
}

export default App