import React, { useContext, useState } from 'react'
import { assets } from '../../assets/frontend_assets/assets'
import {Link, NavLink} from 'react-router-dom'
import { ShopContext} from '../Context/ShopContext';

function Header() {
  
 const logOut = () =>{
  navigate('/login')
  localStorage.removeItem('token')
  setToken('')
  setCartItems({})
  
 }
  const closeNavBar = () =>{
    const navbar = document.getElementById("navbarNavAltMarkup");
    const bsCollapse = new bootstrap.Collapse(navbar,{toggle:false});
    bsCollapse.hide()
  }
  const {setShowSearch,getCartCount,navigate,setToken,setCartItems,token} = useContext(ShopContext)
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary header" >
  <div className="container-fluid">
    <Link to= "/">
    <img src= {assets.logo} alt='logo' className = 'navbar-brand'/>
    </Link>
    <button className="navbar-toggler" type="button" 
    data-bs-toggle="collapse"
  data-bs-target="#navbarNavAltMarkup"
    aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div className="navbar-nav">
        <NavLink to= '/' className="nav-link " onClick={closeNavBar}  >Home</NavLink>
        <NavLink to='/collections' 
        onClick={closeNavBar}
        className="nav-link" >Collections</NavLink>
        <NavLink to= '/about' 
        onClick={closeNavBar}
        className="nav-link">About</NavLink>
        <NavLink to= '/contact' 
        onClick={closeNavBar}
        className="nav-link " aria-disabled="true">Contact</NavLink>
      </div>
    </div>
  </div>
  <div className='search'>
    {/* <input className="form-control me-2 search-bar" type="search" placeholder="Search" /> */}
        <img  onClick={() => setShowSearch(true)} src= {assets.search_icon} className="btn btn-outline-success search-1" />
        <div className=" dropdown profile">
          
          <img onClick={() => token ? null :navigate('/login')} src= {assets.profile_icon} className="nav-link dropdown-toggle nav-profile" role="button" data-bs-toggle="dropdown" 
            />
           {/* dropdown menu */}
          {
            token && <ul className="dropdown-menu dropdown-menu-end ">
            <li><a className="dropdown-item" >My profile</a></li>
            <li><a onClick={() => navigate('/orders')} className="dropdown-item" >Orders</a></li>
            <li><a onClick={logOut} className="dropdown-item">Logout</a></li>
          </ul>
          }
           
        
       
        </div>
        <Link to='/cart' className='cart-link'>
        <img className='bag' src= {assets.cart_icon} />
        <span className='cart-count'>{getCartCount()}</span>
        </Link>
  </div>
</nav>
    </div>
  )
}

export default Header
