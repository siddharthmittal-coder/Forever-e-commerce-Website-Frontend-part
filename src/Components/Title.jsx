import React from 'react'

function Title({text1,text2}) {
  return (
    <div
    className='title-section'>
      <p className='title-1'>{text1} <span className='title-2'>{text2}</span></p>
      <p className='line-1'></p>
    </div>
  )
}

export default Title
