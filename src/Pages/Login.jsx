import React, { useState } from 'react'

function Login() {
  const [currentState,setCurrentState] = useState('Sign Up')
  const onSubmitHandler = async(e) =>{
  e.preventDefault();
  }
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
    <input type="text" className="form-control" id="inputName14" required/>
  </div>
}
  
      <div className="md-6">
    <label for="inputEmail4" className="form-label">Email</label>
    <input type="email" className="form-control" id="inputEmail4" required/>
  </div>
  <div className="md-6">
    <label for="inputPassword4" className="form-label">Password</label>
    <input type="password" className="form-control" id="inputPassword4" required/>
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
  <button  type="button" className="btn btn-dark login-btn">{currentState === 'Login'? 'Sign In': 'Sign Up'}</button>
  </div>
    </form>
    </div>
    </>
  )
}

export default Login
