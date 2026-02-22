import React from 'react'
import Title from '../Components/Title'
import { assets } from '../../assets/frontend_assets/assets'
import NewsletterBox from '../Components/NewsletterBox'

function Contact() {
  return (
    <div className='contact'>
      <div className='contact-1'>
        <Title text1={'CONTACT'} text2={'US'}/>
      </div>
      <div className='contact-2'>
        <img src={assets.contact_img} alt="" />
        <div className='contact-3'>
          <p className='contact-4'>Our Store</p>
          <p className='contact-5'>54709 Williams Station <br /> Suite 350, Washington, USA</p>
          <p className='contact-6'>Tel: (415) 555-0132 <br /> Email: admin@forever.com</p>
          <p className='contact-7'>Careers at Forever</p>
          <p className='contact-8'>Learn more about our team and job openings</p>
          <button type="button" className="btn btn-outline-dark">Explore Jobs</button>
        </div>
      </div>
      <NewsletterBox/>
    </div>
  )
}

export default Contact
