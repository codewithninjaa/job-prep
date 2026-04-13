import React, { useState } from 'react'
import { useNavigate,Link } from 'react-router'
import "../auth.form.scss"
import {useAuth} from "../hooks/useAuth"


const Login = () => {
//const navigate=useNavigate()

const{loading,handleLogin,setLoading}=useAuth()
const navigate =useNavigate()
const[email,setEmail]=useState("")
const[password,setPassword]=useState("")

    const handleSubmit=(e)=>{
        e.preventDefault()
        handleLogin({email,password})
        navigate('/')
    }

    if(loading){
        return (<main>
            <h1>Loading......</h1>
        </main>)
    }
  return (
    <main>
        <div className='form-container'>
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input onChange={(e)=>{setEmail(e.target.value)} } type="email" id="email" placeholder='enter email address' />
                    
                </div>
                <div className="input-group">
                    <label htmlFor="password">password</label>
                    <input onChange={(e)=>{setPassword(e.target.value)}} type="password" id="password" placeholder='enter password' />
                </div>
           <button className='button primary-button'>Login</button>
            </form>
            <p>Don't have an account?<Link to="/register">register</Link></p>
        </div>
    </main>
  )
}

export default Login
