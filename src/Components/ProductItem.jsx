import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import {Link} from 'react-router-dom'
function ProductItem({id,name,image,price}) {
  const {currency} = useContext(ShopContext)
  return (
    
    <Link className='product-card' to={`/products/${id}`}>
      <div className='product_img' >
        <img  src= {image[0]} alt="" />
      </div>
      <p className='product-name'>{name}</p>
      <p className="product-price">{currency} {price}</p>
    </Link>
   
  )
}

export default ProductItem
