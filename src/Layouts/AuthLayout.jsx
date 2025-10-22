import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div className='bg-base-200 min-h-screen'> 
            <nav className='w-11/12 mx-auto py-4'>
                <Navbar/>
            </nav>
            <main className='w-11/12 mx-auto py-4'>
            <Outlet/>

            </main>
        </div>
    );
};

export default AuthLayout;