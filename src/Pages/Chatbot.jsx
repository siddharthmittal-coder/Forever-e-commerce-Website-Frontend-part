import axios from 'axios'
import React from 'react'
import { useContext } from 'react'
import { useState } from 'react'
import { ShopContext } from '../Context/ShopContext'

function Chatbot() {
  const{backendUrl} = useContext(ShopContext)
  const [message,setMessage] = useState('')
  const [reply,setReply] = useState('')
  const sendMessage = async() =>{
    const response = await axios.post(backendUrl + '/api/chat',{message:message});
    setReply(response.data.reply)
  }
  return (
    <div className='chatbot'>
      <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder='Ask something..' />
      <button onClick={sendMessage} className="btn btn-dark">Send</button>
      <p>AI : {reply}</p>
    </div>
  )
}

export default Chatbot

