import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../Context/ShopContext'
import { assets } from '../../assets/frontend_assets/assets'
import RelatedProducts from '../Components/RelatedProducts'
import { speak } from '../utils/speak'

function Product() {
  const {productId} = useParams()
  const {products,currency,addToCart} = useContext(ShopContext)
  const [productData,setProductData] = useState(false)
  const [image,setImage] = useState('')
  const [size,setSize] = useState("")
  const fetchProductData = async() =>{
   products.map((item) =>{
    if(item._id === productId){
      setProductData(item)
      setImage(item.image[0])
      return null
    }
   })
  }
  useEffect(() =>{
    fetchProductData()
  },[productId,products])
  useEffect(() =>{
    if(productData){
      speak(`Your are viewing ${productData.name}`)
    }
  },[productData])
  return productData? (
    <div className='product-page'>
      {/* -------product data----- */}
      <div>
        {/* ----------product images---- */}
        <div className='product-img'>
          <div className='product-1'>
            {
              productData.image.map((item,index) =>(
              <img onClick={() => setImage(item)} src={item} key={index} alt="" />
              ))
            }
          </div>
          <div className='product-2'>
            <img src={image} alt="" />
          </div>
           <div className='product-3'>
          <h1 className='product-4'>{productData.name}</h1>
          <div className='product-5'>
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_dull_icon} alt="" />
            <p className='product-6'>(122)</p>
          </div>
          <p className='product-7'>{currency} {productData.price}</p>
          <p className='product-8'>{productData.description}</p>
          <div>
            <p className='product-9'>Select Size</p>
            <div className='product-10'>
              {productData.sizes.map((item,index) =>(
             <button onClick={() => setSize(item)} className={`product-btn ${item === size ? "product-11" : ""} `} key={index}>{item}</button>
              ))}
            </div>
            <button onClick={() => addToCart(productData._id,size)} className='product-12'>ADD TO CART</button>
            <hr />
            <div className='product-13'>
              <p>100% Original product</p>
              <p>Cash on delivery is available on this product</p>
              <p>Easy return and exchange policy within 7 days.</p>
            </div>
          </div>
        </div>
        </div>
        {/* ----product information------ */}
       
      </div>
      {/* Description and review section  */}
      <div className='product-14'>
        <div className='product-15'>
          <b className='product-16'>Description</b>
          
          <p className='product-17'>Reviwes (122)</p>
        </div>
        <div className='product-18'>
          <p>An e-commerce website is an online platform that facilities the buying and sellling of products of service over the internet. It serves as a virtual marketplace where businessman and individual comes showcase their products,intercat with coustomers, and conduct transactation without the need for a physical presence E-commerce website have goined immense popularity due to thier convience , accesibilty, and the global reach they offer.</p>
          <p>E-commerce website typically display product or service doing with detailed description ,images,prices and any avilable vairities (eg..,size,colors) Each product usually has its own dedicated page with relevant information.</p>
        </div>
      </div>
      {/* Related products */}
      <RelatedProducts category={productData.category} subCategory={productData.subCategory}/>
    </div>
  ) : <div style={{opacity: 'unset'}}></div>
}

export default Product
