import react from 'react';
import Sidebar from '../components/sidebar.jsx';
import { Outlet } from 'react-router';
const Dashboard = () => {
    return (
        <div>
            <div className='flex border shadow  bg-[#161A2C]'>
                <Sidebar />
                <div className='flex-1 ml-16 md:ml-64  h-screen min-h-screen
                flex bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl shadow-lg backdrop-blur-xl p-2'>
                    <Outlet/>
                </div>
            </div>
        </div>
    )
}

export default Dashboard;
 