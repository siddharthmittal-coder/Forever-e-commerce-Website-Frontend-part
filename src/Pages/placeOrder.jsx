import React, { useContext, useState } from 'react'
import Title from '../Components/Title'
import CartTotal from '../Components/cartTotal'
import { assets } from '../../assets/frontend_assets/assets'
import { useNavigate } from 'react-router-dom'
import { ShopContext } from '../Context/ShopContext'

function placeOrder() {
  const [payment,setPayment] = useState('cod')
  const {navigate} = useContext(ShopContext)
  return (
    <div className='placeorder'>
      {/* -----Left side------ */}
      <div className='placeorder-left'>
        <div className='placeorder-1'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'}/>
        </div>
        <div className='placeorder-2'>
         <input className='placeorder-3' type="text" placeholder='First name' />
         <input className='placeorder-4' type="text" placeholder='Last name' />
        </div>
         <input className='placeorder-5' type= "email" placeholder='Email Adress' />
         <input className='placeorder-5' type= "text" placeholder='Street' />
         <div className='placeorder-2'>
         <input className='placeorder-3' type="text" placeholder='City' />
         <input className='placeorder-4' type="text" placeholder='State' />
         </div>
         <div className='placeorder-2'>
         <input className='placeorder-3' type="number" placeholder='pinCode' />
         <input className='placeorder-4' type="text" placeholder='country' />
         </div>
         <input className='placeorder-5' type= "number" placeholder='Phone' />
      </div>
      {/* ----Right side---- */}
      <div className='placeorder-right'>
      <div className='placeorder-right-row' >
        <CartTotal/>
        </div>
      <div className='placeorder-6'>
        <Title text1={'PAYMENT'} text2={'METHOD'}/>
        
        {/* -----Payment method selection */}
        <div className='placeorder-7'>
        <div onClick={() => setPayment('stripe')} className={`placeorder-8 ${payment === 'stripe'? 'active': ''}`}>
          <p></p>
          <img src={assets.stripe_logo} alt="" />
        </div>
         <div onClick={() => setPayment('razerpay')} className={`placeorder-8 ${payment === 'razerpay'? 'active': ''}`}>
          <p></p>
          <img src={assets.razorpay_logo} alt="" />
        </div>
         <div onClick={() => setPayment('cod')} className={`placeorder-8 ${payment === 'cod'? 'active': ''}`}>
          
          <p>CASH ON DELIVERY</p>
        </div>
        </div>
        <div className='placeorder-9'>
          <button  onClick={() => navigate("/order")} className='placeorder-btn'>Place Order</button>
         </div>
        </div>
        
      <div>

      </div>
      </div>
    </div>
  )
}

export default placeOrder
