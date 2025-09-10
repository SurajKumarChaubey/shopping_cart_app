import React from 'react'
import { CartSlice } from './redux/slice/CartSlice'
import {Routes , Route} from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'

import Men from './pages/Men'
import Women from './pages/Women'
import Kids from './pages/Kids'



import SignUp from './pages/SignUp'
import Login from './pages/Login'
import SingleItem from './components/SingleItem'

import Main_Navbar from './components/Main_Navbar'
import { useSelector } from 'react-redux'




const App = () => {
 
  
  return (
    <div>
      <Main_Navbar></Main_Navbar>

      

      <Routes>
        <Route  path = "/" element = {<Home />} />
        <Route path = '/cart' element = {<Cart />} />
        <Route path = '/signup' element = {<SignUp />} />
        <Route path = '/login' element = {<Login />} />
        <Route path = '/mens' element = {<Men />} />
        <Route path = '/womens' element = {<Women />} />
        <Route path = '/kids' element = {<Kids />} /> 
        <Route path = '/post/:id' element = {<SingleItem />} />
        
      </Routes> 

       </div>
    
  )
}

export default App
