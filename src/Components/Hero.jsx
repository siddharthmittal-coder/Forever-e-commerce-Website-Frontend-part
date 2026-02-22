import React from 'react'
import { assets } from '../../assets/frontend_assets/assets'
function Hero() {
  return (
    <div className='hero-section'>
      {/* hero left side */}
      <div className='hero-left'>
      <div className='hero-1'>
        <p className='line-1'></p>
        <p>Our BestSellers</p>
      </div>
      <h1 className='line-2 prata-regular'>Latest Arrivals</h1>
      <div className='hero-1'>
        <p>SHOP NOW</p>
        <p className='line-1'></p>
      </div>
      </div>
      {/* hero right side */}
      <div className='hero-right'>
      <img className='hero-img' src= {assets.hero_img} alt="" />
      </div>
    </div>
  )
}

export default Hero
