import React from 'react'

function NewsletterBox() {
  const onSubmitHandler =(e) =>{
  e.preventDefault()
  }
  return (
    <div className='news'>
      <p className='news-1'>Subscribe now & get 20% off</p>
      <p className='news-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      <form onSubmit={onSubmitHandler} className='news-3'>
        <input className='news-form' type= "email" placeholder='Enter your email' required />
        <button className='news-btn' type='submit'>SUBSCRIBE</button>
      </form>
    </div>
  )
}

export default NewsletterBox
