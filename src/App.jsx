import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from "./Pages/Home"
import About from "./Pages/About"
import Collections from "./Pages/Collections"
import Contact from "./Pages/Contact"
import Cart from "./Pages/Cart"
import PlaceOrder from "./Pages/placeOrder"
import Order from "./Pages/Order"
import Login from './Pages/Login'
import Product from './Pages/Product'
import Header from './Components/Header'
import Footer from './Components/Footer'
import SearchBar from './Components/SearchBar'
import Chatbot from './Pages/chatbot'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import VoiceNavigation from './Components/VoiceNavigation'
function App() {
  return (
    <div>
      <ToastContainer/>
      <Header/>
      <SearchBar/>
      <VoiceNavigation/>
      <Routes>
      <Route path='/' element = {<Home/>}/>
      <Route path='/collections' element = {<Collections/>}/>
      <Route path='/about' element = {<About/>}/>
       <Route path='/contact' element = {<Contact/>}/>
       <Route path='/login' element = {<Login/>}/>
        <Route path='/cart' element = {<Cart/>}/>
         <Route path='/order' element = {<Order/>}/>
         <Route path='/placeOrder' element = {<PlaceOrder/>}/>
        <Route path='/products/:productId' element= {<Product/>}/>
        <Route path='/chatbot' element = {<Chatbot/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
