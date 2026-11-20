import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
    const nav = [
        "", "", ""
    ]
    return (
        <div className='flex justify-center'>
            <ul className='flex gap-5 '>
                <NavLink to="allFriends">All Friends</NavLink>
                <NavLink to="myRequests">My Request</NavLink>
                <NavLink to="meRequests">Request Me</NavLink>
            </ul>
        </div>
    )
}

export default Navbar
