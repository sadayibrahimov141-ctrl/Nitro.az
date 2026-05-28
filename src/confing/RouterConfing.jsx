import React from 'react'
import { Routes , Route } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import NotFound from '../pages/NotFound'
import Product from '../pages/Product'
import ProductDetail from '../components/ProductDetail'
import Favorites from '../components/Favorites'

function RouterConfing() {
  return (
    <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        
       
        <Route path='/product' element={<Product />} /> 
        
        <Route path='/product-detail/:id' element={<ProductDetail />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path='*' element={<NotFound />} /> 
    </Routes>
  )
}

export default RouterConfing