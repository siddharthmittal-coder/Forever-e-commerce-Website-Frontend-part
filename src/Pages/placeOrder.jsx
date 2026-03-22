import React, { useContext, useState } from 'react'
import Title from '../Components/Title'
import CartTotal from '../Components/cartTotal'
import { assets } from '../../assets/frontend_assets/assets'
import { data, useNavigate } from 'react-router-dom'
import { ShopContext } from '../Context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

function placeOrder() {
  const [payment,setPayment] = useState('cod')
  const {navigate,backendUrl,token,cartItems,setCartItems,getCartAmount,delivery_fees,products} = useContext(ShopContext)
  const [formData,setFormData] = useState({
    firstName:'',
    lastName:'',
    email:'',
    street:'',
    city:'',
    state:'',
    zipcode:'',
    country:'',
    phone:''
  })
  const onChangeHandler = (e) =>{
    const name = e.target.name
    const value = e.target.value
    setFormData(data =>({...data,[name]:value}))
  }
  const onSubmitHnadler = async(e) =>{
   e.preventDefault();
   try {
    let orderItems = []
    for(const items in cartItems){
      for(const item in cartItems[items]){
        if(cartItems[items][item]>0){
          const itemInfo = structuredClone(products.find(product => product._id === items))
          if(itemInfo){
            itemInfo.size = item
            itemInfo.quantity = cartItems[items][item]
            orderItems.push(itemInfo)
          }
        }
      }
    }
    let orderData = {
      address:formData,
      items:orderItems,
      amount:getCartAmount()+delivery_fees
    }
    switch(payment){
      // Api calls fro cod
      case 'cod':
        const response =  await axios.post(backendUrl + '/api/order/place',orderData,{headers:{token}})
        if(response.data.success){
          setCartItems({})
          navigate('/order')
        }  else{
          toast.error(response.data.message)
        }
        break;
        default:
          break;
    }
   } catch (error) {
      console.log(error)
      toast.error(error.message)
   }
  }
  
  return (
    <form onSubmit={onSubmitHnadler} className='placeorder'>
      {/* -----Left side------ */}
      <div className='placeorder-left'>
        <div className='placeorder-1'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'}/>
        </div>
        <div className='placeorder-2'>
         <input required  onChange = {onChangeHandler} name = 'firstName' value={formData.firstName} className='placeorder-3' type="text" placeholder='First name' />
         <input required  onChange = {onChangeHandler} name = 'lastName' value={formData.lastName} className='placeorder-4' type="text" placeholder='Last name' />
        </div>
         <input required  onChange = {onChangeHandler} name = 'email' value={formData.email} className='placeorder-5' type= "email" placeholder='Email Adress' />
         <input required  onChange = {onChangeHandler} name = 'street' value={formData.street} className='placeorder-5' type= "text" placeholder='Street' />
         <div className='placeorder-2'>
         <input  required onChange = {onChangeHandler} name = 'city' value={formData.city} className='placeorder-3' type="text" placeholder='City' />
         <input required  onChange = {onChangeHandler} name = 'state' value={formData.state} className='placeorder-4' type="text" placeholder='State' />
         </div>
         <div className='placeorder-2'>
         <input required  onChange = {onChangeHandler} name = 'zipcode' value={formData.zipcode} className='placeorder-3' type="number" placeholder='pinCode' />
         <input required  onChange = {onChangeHandler} name = 'country' value={formData.country} className='placeorder-4' type="text" placeholder='country' />
         </div>
         <input  required onChange = {onChangeHandler} name = 'phone' value={formData.phone} className='placeorder-5' type= "number" placeholder='Phone' />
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
          <button  type='submit' className='placeorder-btn'>Place Order</button>
         </div>
        </div>
        
      <div>

      </div>
      </div>
    </form>
  )
}

export default placeOrder
