import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

function RelatedProducts({category,subCategory}) {
  const {products} = useContext(ShopContext)
  const [related,setRelated] = useState([])
  useEffect(() =>{
    if(products.length>0){
      let productCopy = products.slice()
      productCopy= productCopy.filter((item) => category=== item.category )
      productCopy= productCopy.filter((item) => subCategory=== item.subCategory )
      setRelated(productCopy.slice(0,5))
    }
  },[products,category,subCategory])
  return (
    <div className='realated-products-1'>
      <div className='realated-products-2'>
       <Title text1={"RELATED"} text2={"PRODUCTS"}/>
      </div>
      <div className='realated-products-3'>
      {related.map((item,index) => (
        <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image}/>
      ))}
      </div>
    </div>
  )
}

export default RelatedProducts
