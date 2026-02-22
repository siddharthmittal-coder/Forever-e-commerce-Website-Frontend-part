import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from './Title'

function CartTotal() {
  const {currency,delivery_fees,getCartAmount} = useContext(ShopContext)
  return (
    <div className='carttotal'>
      <div>
        <Title text1={'CART'} text2={'TOTAL'}/>
      </div>
      <div>
        <div className='carttotal-1'>
          <p>Subtotal</p>
          <p> {currency} {getCartAmount()}.00</p>
        </div>
        <hr />
        <div className='carttotal-2'>
          <p>Shipping Fees</p>
          <p>{currency} {delivery_fees}.00</p>
        </div>
        <hr />
        <div className='carttotal-3'>
          <b>Total</b>
          <b>{currency} {getCartAmount() === 0 ? 0: getCartAmount()+delivery_fees}.00</b>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
