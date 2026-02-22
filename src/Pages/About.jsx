import React from 'react'
import Title from '../Components/Title'
import { assets } from '../../assets/frontend_assets/assets'
import NewsletterBox from '../Components/NewsletterBox'
function About() {
  return (
    <div className='about'>
      <div className='about-1'>
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>
      <div className='about-2'>
        <img className='about-3' src={assets.about_img} alt="" />
        <div className='about-4'>
          <p>Forever was born aot of passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simpe idea to provide a platform where coustomers can easily discover, explore and purchase a wide range of products from the comfort of their homes.</p>
          <p>Since our inception ,we've worked firelessely to curate a diverse selction of high-quality products that cater to every faste and perference. From fashion and beauty to electrioncs and home essentiols, we offer on extrensive collection sourced from trusted brands and suppliers.</p>
          <b className='about-5'>Our Mission</b>
          <p>Our mission at Forever is to empower coustomer with choice, convience and confidence. We're dedicated to providing a seamless shopiing experience that exceeds exceptation, from browsing and ordering to deleivery and beyond.</p>
        </div>
      </div>
      <div className='about-6'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>
      <div className='about-7'>
        <div className='about-8'>
          <b>Quality Assurance:</b>
          <p>We meticiculosly select and vet each product to ensure it meets our strignet quality standards</p>
        </div>
        <div className='about-8'>
          <b>Convience:</b>
          <p>With our user-friendly interface and hassle free ordering process, shopping has never been order</p>
        </div>
        <div className='about-8'>
          <b>Exceptional Coustomer Service:</b>
          <p>Our team of dedicated proffesional in hier to asssit you the way, ensuring your satisfaction in our top pirority</p>
        </div>
      </div>
      <NewsletterBox/>
    </div>
  )
}

export default About
