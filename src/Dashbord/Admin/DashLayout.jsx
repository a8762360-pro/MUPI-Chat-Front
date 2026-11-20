import React from 'react'
import { Outlet } from 'react-router'
import DashNav from './NavBar/DashNav'

const DashLayout = () => {
    return (
        <div>
            <DashNav></DashNav>
            <Outlet></Outlet>
        </div>
    )
}

export default DashLayout
