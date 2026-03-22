import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from '../Components/Title'
import { assets } from '../../assets/frontend_assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'
function Order() {
  const {currency,backendUrl,token} = useContext(ShopContext)
  const [order,setOrder] = useState([])
  const loadOrders = async() =>{
    try {
      if(!token){
        return null
      }
      const response = await axios.post(backendUrl +'/api/order/userorder',{},{headers:{token}})
     console.log(response)
  if(response.data.success){
    let orderList = []
    response.data.orders.map((order) =>{
    order.items.map((item) =>{
    item['status'] = order.status
    item['payment'] = order.payment
    item['paymentMethod'] = order.paymentMethod
     item['date'] = order.Date
     
     
     orderList.push(item)
    })
    })
    setOrder(orderList.reverse())
    
  }
  else{
    toast.error(response.data.message)
  }
    } 
    catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  
  } 
  useEffect(() =>{
  loadOrders()
  },[token])

  return (
    <div className='order'>
      <div className='order-1'>
        <Title text1={'MY '} text2={'ORDERS'}/>
      </div>
      {
        order.map((item,index) =>(
          <div className='order-2' key={index}>
           <div className='order-3'>
            <img src={item.image[0]} alt="" />
             <div className='order-info'>
              <p>{item.name}</p>
              <p>{currency}{item.price}</p>
             <p>Quantity :{item.quantity}</p>
             <p>Size :{item.size}</p>
             <p>Date: <span className='order-4'>{item.date? new Date(Number(item.date)).toDateString():"No Date"}</span></p>
             <p>Payment: <span className='order-4'>{item.paymentMethod}</span></p>
             </div>
              <div className='order-5'>
            <span className='order-6'>
              <p>{item.status}</p>
            </span>
             <button onClick={loadOrders} type="button" className="btn btn-light">Track Order</button>
           </div>
            
           </div>
          
          </div>
        ))
      }
    </div>
  )
}

export default Order
