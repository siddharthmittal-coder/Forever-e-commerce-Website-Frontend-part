import React from 'react'
import { assets } from '../../assets/frontend_assets/assets'

function Footer() {
  return (
    <div className='footer-head'>
      <div className='footer'>
        <div className='footer-1'>
          <img className='navbar-brand' src= {assets.logo} alt="" />
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae autem ea non consectetur reprehenderit, consequatur harum deleniti aliquam odio necessitatibus possimus, voluptate ex quam cupiditate, magni facere distinctio eaque expedita?</p>
        </div>
        <div className='footer-2'>
          <p>COMPANY</p>
          <ul className='footer-ul'>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy poicy</li>
          </ul>
        </div>
        <div className='footer-2'>
          <p>GET IN TOUCH</p>
          <ul className='footer-ul'>
            <li>+1 212-456-7890</li>
            <li>sidhartbindal@gmail.com</li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className='footer-p'>Copyright 2024@ forever.com - All Right Reserved</p>
      </div>
    </div>
  )
}

export default Footer
