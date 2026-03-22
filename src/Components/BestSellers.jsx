import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

function BestSellers() {
  const {products} = useContext(ShopContext)
  const [bestseller,setBestSeller] = useState([])
  // useEffect(()=>{
  //   console.log("Full Products:",products)
  //   if(products.length>0){
  //     console.log("First Products:",products[0])
  //   }
  // },[products])
 useEffect(() =>{
  if(products.length>0){
   const bestProducts = products.filter((item) =>(item.bestSeller));
   setBestSeller(bestProducts.slice(0,5))
    console.log(bestProducts)
  }
  
    
 },[products])
    
  return (
    <div>
      <div>
        <Title text1={'BEST'} text2={'SELLESR'}/>
        <p className='bestsellers'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis nobis cumque assumenda illo rerum adipisci esse molestiae atque. 
        </p>
      </div>
       <div className='product-container'>
        {
          bestseller.map((item,index) => (
           <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} />
          ))
        }
       </div>
    </div>
  )
}

export default BestSellers
