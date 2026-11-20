import { Outlet } from "react-router"
// import Navbar from "./navBar/Navbar"
import HomeNavbar from "../Sosial Sec/NavBar/HomeNavbar"
import GroupNav from "./Navbar/GroupNav"

const GroupLayout = () => {
    return (
        <div className="bg-white min-h-screen flex flex-col">
            <HomeNavbar />

            <div className="grid grid-cols-1 md:grid-cols-4 flex-1">
                <div className="md:col-span-1 w-full p-3">
                    <GroupNav></GroupNav>
                </div>

                <div className="md:col-span-3 w-full bg-amber-200 p-4 overflow-y-auto">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default GroupLayout
