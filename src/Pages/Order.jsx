import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from '../Components/Title'
import { assets } from '../../assets/frontend_assets/assets'
function Order() {
  const {products,currency} = useContext(ShopContext)
  return (
    <div className='order'>
      <div className='order-1'>
        <Title text1={'MY '} text2={'ORDERS'}/>
      </div>
      {
        products.slice(1,4).map((item,index) =>(
          <div className='order-2' key={index}>
           <div className='order-3'>
            <img src={item.image[0]} alt="" />
             <div className='order-info'>
              <p>{item.name}</p>
              <p>{currency}{item.price}</p>
             <p>Quantity :1</p>
             <p>Size :M</p>
             <p>Date: <span className='order-4'>10,febuarary,2026</span></p>
             </div>
              <div className='order-5'>
            <span className='order-6'>
              <p>Ready to ship</p>
            </span>
             <button type="button" className="btn btn-light">Track Order</button>
           </div>
            
           </div>
          
          </div>
        ))
      }
    </div>
  )
}

export default Order
