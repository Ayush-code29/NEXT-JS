import React, { useContext } from 'react'
import usercontext from '../context/UserContext'

const Profile = () => {
    const {user} = useContext(usercontext)
    if(!user) return <div>Please login</div>
    return <div> welcome {user.username}</div>
}

export default Profile