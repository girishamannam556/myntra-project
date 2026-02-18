import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home/Home';
import Men from './components/Men/Men';
import Women from './components/Women/Women'; 
import Kids from './components/Kids/Kids';
import NotFound from './components/NotFound/NotFound';  
import Products from './components/Products/Products';
import ProductDetails from './components/ProductDetails/ProductDetails';
import { BrowserRouter, Routes, Route, NavLink, useNavigate  } from 'react-router-dom';

function App() {

    return (
    <>
      <BrowserRouter>
      <nav className='nav-style'>
        <NavLink to='/' className="nav-link">Home</NavLink> 
        <NavLink to='/men' className="nav-link">Men</NavLink>
        <NavLink to='/women' className="nav-link">Women</NavLink>
        <NavLink to='/kids' className="nav-link">Kids</NavLink>
        <NavLink to='/products' className="nav-link">Products</NavLink>
        <NavLink to='/product/:id' className="nav-link">Product Details</NavLink>
      </nav>
      <Routes>
        <Route path='/' element={<Home />} />   
        <Route path='/men' element={<Men/>}/>
        <Route path='/women' element={<Women/>}/>
        <Route path='/kids' element={<Kids/>}/>
        <Route path='*' element={<NotFound/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/product/:id' element={<ProductDetails/>}/>
      </Routes>      
      </BrowserRouter>
      </>
  )
}

export default App
