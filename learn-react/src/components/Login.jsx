import React, { useContext, useState } from 'react'
import usercontext from '../context/UserContext'

const Login = () => {
    const[username,setusername] = useState('')
    const [password, setpassword] = useState('')
    const {setuser} = useContext(usercontext)
    const handlesubmit = (e)=>{
        e.preventDefault()
        setuser({username,password})
    }
  return (
    <div>
        <h2>Login</h2>
        <input type='text' placeholder='username' value={username} onChange={(e)=> setusername(e.target.value)}></input>
        <input type="text" placeholder='password' value={password} onChange={(e)=> setpassword(e.target.value)}/>
        <button onClick={handlesubmit}>Submit</button>
    </div>
  )
}

export default Login