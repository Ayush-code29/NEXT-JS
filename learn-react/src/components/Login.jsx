
import React, { useContext, useState } from 'react'
import usercontext from '../context/UserContext'

const Login = () => {
    const [username, setusername] = useState('')
    const [password, setpassword] = useState('')

    const { setuser } = useContext(usercontext)

    const handlesubmit = (e) => {
        e.preventDefault()

        if (!username.trim() || !password.trim()) {
            alert('Please enter username and password')
            return
        }

        setuser({ username })
        
        setusername('')
        setpassword('')
    }

    return (
        <div>
            <h2>Login</h2>

            <form onSubmit={handlesubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setusername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setpassword(e.target.value)}
                />

                <button type="submit">Login</button>
            </form>
        </div>
    )
}

export default Login
