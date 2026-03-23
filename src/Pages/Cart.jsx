import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from '../Components/Title'
import { assets } from '../../assets/frontend_assets/assets'
import CartTotal from '../Components/CartTotal'

function Cart() {
  const {products,currency,cartItems,decreaseQuantity,navigate} = useContext(ShopContext)
  const [carData,setCardData] = useState([])
  useEffect(() =>{
    if(products.length>0){ 
      const tempData = [];
      for(const items in cartItems){
    for(const item in cartItems[items]){
      if(cartItems[items][item]>0){
        tempData.push({
          _id:items,
          size: item,
          quantity: cartItems[items][item]
        })
      }
    }
  }
setCardData(tempData)
}
  
 
  
  },[cartItems,products])
  return (
    <div className='cart'>
      <div className='cart-1'>
        <Title text1={'YOUR'} text2={'CART'}/>
      </div>
      <div className='cart-2'>
        {
          carData.map((item,index) => {
          const productsData = products.find((product) => product._id === item._id)
          return (
            <div className='cart-3' key={index}>
              <div className='cart-4'>
                <img src={productsData.image[0]} alt="" />
              </div>
              <div className='cart-5'>
                <p>{productsData.name}</p>
                <div className='cart-6'>
                  
                  <p>{currency} {productsData.price}</p>
                 <p>Size : {item.size}</p>
                 <p>Quantity: {item.quantity}</p>
                
                 </div>
                 
                </div>
                <img onClick={() => decreaseQuantity(item._id,item.size)} className='cart-7' src= {assets.bin_icon} alt="" />
              </div>

              
          )
})
        }
      </div>
      <div>
        <div >
         <CartTotal/>
         <div className='cart-8'>
          <button onClick={() => navigate("/placeOrder")} className='cart-btn'>PROCEED TO CHECKOUT</button>
         </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
