import React, { useEffect } from 'react'
import { speak } from '../utils/speak';
import { useLocation } from 'react-router-dom'
function VoiceNavigation() {
  const location = useLocation();
  useEffect(() =>{
   if(location.pathname === '/'){
    speak("Welcome Home page ")
   }
   if(location.pathname === '/collections'){
    speak("This is collection page enjoy with our prdoucts ")
   }
   if(location.pathname === '/about'){
    speak("This is about page of our website ")
   }
   if(location.pathname === '/cart'){
    speak("This is your cart page ")
   }
   if(location.pathname === '/placeOrder'){
    speak("Pleased fill infromation to take order and suggest payment method and press place Order button ")
   }
    if(location.pathname === '/order'){
    speak("This is you all orders list")
   }
  },[location])
  return (
    <div>
      
    </div>
  )
}

export default VoiceNavigation

