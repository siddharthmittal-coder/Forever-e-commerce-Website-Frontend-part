import React from 'react'
import { assets } from '../../assets/frontend_assets/assets'

function OurPolicy() {
  return (
    <div className='policy'>
      <div>
      <img src= {assets.exchange_icon} alt="" />
      <p className='policy-1'>Easy exchange policy</p>
      <p className='policy-2'>We offer hassle free exchange policy</p>
      </div>
      <div>
      <img src= {assets.quality_icon} alt="" />
      <p className='policy-1'>7 Days return policy</p>
      <p className='policy-2'>We provide 7 days free returns policy</p>
      </div>
      <div>
      <img src= {assets.support_img} alt="" />
      <p className='policy-1'>Best coustome support</p>
      <p className='policy-2'>We provide 24/7 coustomer support</p>
      </div>
    </div>
  )
}

export default OurPolicy
