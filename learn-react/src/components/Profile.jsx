
import React, { useContext } from 'react'
import usercontext from '../context/UserContext'

const Profile = () => {
    const { user, setuser } = useContext(usercontext)

    if (!user) {
        return <div>Please login</div>
    }

    const handlelogout = () => {
        setuser(null)
    }

    return (
        <div>
            <h2>Welcome {user.username}</h2>

            <button onClick={handlelogout}>
                Logout
            </button>
        </div>
    )
}

export default Profile
