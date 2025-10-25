import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ToastContainer } from 'react-toastify';

const HomeLayout = () => {
    return (
        <div>
            <section className='w-11/12 mx-auto my-3'>
                <Navbar></Navbar>
            </section>
           <Outlet></Outlet> 
            <ToastContainer />
           <section className='w-11/12 mx-auto my-3'>
            <Footer></Footer>
           </section>
        </div>
    );
};

export default HomeLayout;