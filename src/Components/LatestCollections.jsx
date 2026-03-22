import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

function LatestCollections() {
  const {products} = useContext(ShopContext)
  const [latestProducts,setLatestProducts] = useState([])
  useEffect(() =>{
   setLatestProducts(products.slice(0,10))
  },[products])
  return (
    <div>
      <div>
        <Title text1={'LATEST'} text2={'COLLECTIONS'}/>
        <p className='collection-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      </div>
      {/* Rendering products */}
      <div className='product-container'>
        {
          latestProducts.map((item,index) => (
         <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
          ))
        }
      </div>
    </div>
  )
}

export default LatestCollections
