import React from 'react'
import { NavLink } from 'react-router'

const DashNav = () => {
  return (
    <div className='flex justify-center my-6'>
      <ul className='flex gap-5'>
        {/* <NavLink to="/">Home</NavLink> */}
        <NavLink to="userRequiest">User Requiest</NavLink>
        <NavLink>New Groups</NavLink>
      </ul>
    </div>
  )
}

export default DashNav
