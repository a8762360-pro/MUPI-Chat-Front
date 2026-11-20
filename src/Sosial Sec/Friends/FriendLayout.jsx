import React from 'react'
import { Outlet } from 'react-router'

const FriendLayout = () => {
  return (
    <div className='bg-white h-screen'>
      <Outlet></Outlet>
    </div>
  )
}

export default FriendLayout
