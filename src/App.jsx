import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Viewmore from './pages/Viewmore'
import PagenotFound from './pages/PagenotFound'
import Footer from './components/Footer'


function App() {
  return (
    <>

    
 
 <Routes>
  <Route path='/' element={<Home/>} />
  <Route path='/cart' element={<Cart/>} />
  <Route path='/wishlist' element={<Wishlist/>} />
  <Route path='/:id/view' element={<Viewmore/>} />
  <Route path='/*' element={<PagenotFound/>} />
 </Routes>
 
 <Footer/>
   
    
    </>
   
  )
}

export default App