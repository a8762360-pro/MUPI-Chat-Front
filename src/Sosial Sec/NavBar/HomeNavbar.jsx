import { Link, NavLink } from 'react-router';
import { FaFacebookMessenger, FaBell, FaHome, FaUsers, FaUserFriends } from 'react-icons/fa';
import UseAuth from '../../Hook/UseAuth';
import muliLogo from "../../assets/mupi.webp"

const HomeNavbar = () => {
    const { user, logOut, } = UseAuth();
    // কম্পোনেন্টের বাইরে বা ভেতরে একটি ফাংশন ভেরিয়েবল তৈরি করুন
    const getNavLinkClass = ({ isActive }) => {
        return `btn btn-ghost rounded-xl px-6 transition-all duration-300 ${isActive
            ? 'bg-blue-600  shadow-sm border border-slate-200/60'
            : 'hover:bg-gray-100 bg-white text-gray-600 border border-transparent'
            }`;
    };

    return (
        <div className="navbar bg-emerald-900 shadow-md px-15 sticky top-0 z-50 justify-between">
            <div className="flex items-center gap-2">
                <Link to="/" className="text-3xl font-extrabold text-white tracking-wider">
                <img className='h-10 w-10 rounded-full' src={muliLogo} alt="" />
                </Link>
                    <h1 className='text-4xl text-white font-bold'>MUPI Circle</h1>
                {/* <div className="relative hidden md:block">
                    <input
                        type="text"
                        placeholder="Search MUPI..."
                        className="input input-sm bg-gray-100 input-bordered rounded-full pl-9 w-48  transition-all border-none outline-none text-black focus:ring-1 focus:ring-blue-500"
                    />
                    <FaSearch className="absolute left-3 top-2.5 text-gray-400 text-sm" />
                </div> */}
            </div>

            <div className="flex items-center gap-2 sm:gap-6 text-xl">
                {/* Home Link */}
                <NavLink
                    to="/"
                    className={getNavLinkClass}
                >
                    <FaHome className="text-2xl" title="Home" />
                </NavLink>

                <NavLink
                    to="/friends"
                    className={getNavLinkClass}
                >
                    <FaUserFriends className="text-2xl" title="Friends" />
                </NavLink>

                <NavLink
                    to="/groupes"
                    className={getNavLinkClass}
                >
                    <FaUsers className="text-2xl" title="Groups" />
                </NavLink>
            </div>

            <div className="flex items-center gap-2">
                <NavLink to="/inbox" className="btn btn-circle btn-sm bg-gray-200 border-none hover:bg-gray-300 text-gray-800">
                    <FaFacebookMessenger className="text-base" title="Chats" />
                </NavLink>

                <button className="btn btn-circle btn-sm bg-gray-200 border-none hover:bg-gray-300 text-gray-800">
                    <FaBell className="text-base" title="Notifications" />
                </button>

                <div className="dropdown dropdown-end ml-1">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                        <div className="w-9 rounded-full ring ring-blue-500 ring-offset-base-100 ring-offset-2">
                            <img
                                src={user?.imageName || "https://i.ibb.co/mR4qBvb/user.png"}
                                alt="Profile"
                            />
                        </div>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-lg bg-base-100 rounded-xl w-56 border border-gray-100">
                        <li className="font-semibold px-3 py-2 ">
                            {user?.name || "Not user"}
                        </li>
                        <div className="divider my-0"></div>
                        <li>
                            {
                                user ? <button onClick={logOut} className="text-red-500 font-medium hover:bg-red-50">
                                    Logout
                                </button> : 
                                <div className='flex flex-row'> 
                                    <NavLink to="/login" className="text-red-500 font-medium hover:bg-red-50">
                                        Login
                                    </NavLink>
                                    <NavLink to="/register" className="text-red-500 font-medium hover:bg-red-50">
                                        Registation
                                    </NavLink>
                                </div>
                            }
                        </li>
                        <li>
                            {
                                user?.role === "admin" ?  
                                    <div>
                                        <NavLink to="dashbord">Dashbord</NavLink>
                                    </div> : ""
                                
                            }
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default HomeNavbar;