import React from 'react'
import { Outlet } from 'react-router'
import DashNav from './NavBar/DashNav'
import HomeNavbar from '../../Sosial Sec/NavBar/HomeNavbar'

const DashLayout = () => {
    return (
        <div>
            <HomeNavbar></HomeNavbar>
            <DashNav></DashNav>
            <Outlet></Outlet>
        </div>
    )
}

export default DashLayout
