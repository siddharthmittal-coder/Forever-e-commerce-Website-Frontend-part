import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [currentState,setCurrentState] = useState('Login')
  const {token,setToken,backendUrl,navigate} = useContext(ShopContext)
  const [name,setName] = useState('')
  const [password,setPassword] = useState('')
  const [email,setEmail] = useState('')
  const onSubmitHandler = async(e) =>{
  e.preventDefault();
  try {
    if(currentState === 'Sign Up'){
      const response = await axios.post(backendUrl + '/api/user/register',{name,email,password})
      if(response.data.success){
        setToken(response.data.token)
        localStorage.setItem('token',response.data.token)
      }
      else{
     toast.error(response.data.message)
      }
    }
    else{
      const response = await axios.post(backendUrl + '/api/user/login',{email,password})
      if(response.data.success){
        setToken(response.data.token)
        localStorage.setItem('token',response.data.token)
      }
      else{
     toast.error(response.data.message)
      }
    }
  } catch (error) {
    console.log(error)
    toast.error(error.message)
  }
  }
  useEffect(() =>{
   if(token){
    navigate('/')
   }
  },[token])
  return (
    <>
    <div className="loginpage">
    <form onSubmit={onSubmitHandler} className='login'>
      <div className='login-1'>
        <p className='login-2'>{currentState}</p>
        <p className='line-1'></p>
      </div>
      <div className="loginform">
        {currentState === 'Login'? '':
      <div className="md-6">
    <label for="inputName14" className="form-label">Name</label>
    <input type="text" className="form-control" id="inputName14" value={name} onChange={(e) => setName(e.target.value)} required/>
  </div>
}
  
      <div className="md-6">
    <label for="inputEmail4" className="form-label">Email</label>
    <input type="email" className="form-control" id="inputEmail4"  onChange={(e) => setEmail(e.target.value)} value={email} required/>
  </div>
  <div className="md-6">
    <label for="inputPassword4" className="form-label">Password</label>
    <input type="password" className="form-control" id="inputPassword4" value={password} onChange={(e) => setPassword(e.target.value)} required/>
  </div>
  </div>
  <div className="login-3">
    <p>Forgot your password?</p>
   {currentState === 'Login'?
   <p onClick={() => setCurrentState('Sign Up')}>Create Account</p>: 
   <p onClick={() => setCurrentState('Login')}>Login Here</p>
   } 
  </div>
  <div className='login-4'>
  <button  type="submit" className="btn btn-dark login-btn">{currentState === 'Login'? 'Sign In': 'Sign Up'}</button>
  </div>
    </form>
    </div>
    </>
  )
}

export default Login
