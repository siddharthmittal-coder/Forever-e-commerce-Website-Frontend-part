import React, { useContext, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { assets } from '../../assets/frontend_assets/assets'

function SearchBar() {
  const {search,setSearch,showSearch,setShowSearch} = useContext(ShopContext)
  return   (
    <div  className={`search-bar ${showSearch? "": "hide"}`}>
      <div className= "search-wrapper">
        <input className='serach-2' value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder='Search' />
        <img className='search-3' src= {assets.search_icon} alt="" />
      </div>
      <img className='search-4' onClick={() => setShowSearch(false)} src= {assets.cross_icon} alt="" />
    </div>
  )
}

export default SearchBar
