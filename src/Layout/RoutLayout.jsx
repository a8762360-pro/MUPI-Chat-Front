import { Outlet } from 'react-router';
import HomeNavbar from '../Sosial Sec/NavBar/HomeNavbar';

const RoutLayout = () => {
    return (
        <div className='bg-white'>
            <HomeNavbar></HomeNavbar>
            <Outlet></Outlet>
        </div>
    );
};

export default RoutLayout;