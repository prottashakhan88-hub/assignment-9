import React from 'react';
import { FaCircleUser } from 'react-icons/fa6';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Navbar = () => {
  //  const {user} = user(AuthContext)
    return (
         <div className='navbar'>
          <div>
           {/* { {user && user.email} } */}
          </div>
      <div className='navbar-start'>
        
        <div className='dropdown'>
          <div tabIndex={0} role='button' className='btn btn-ghost lg:hidden'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-5 w-5'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M4 6h16M4 12h8m-8 6h16'
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className='menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow'
          >
            <li>
              <NavLink to='/'>Home</NavLink>
            </li>
            <li>
              <NavLink to='/Plants'>Plants</NavLink>
            </li>
            <li>
              <NavLink to='/My-Profile'> My Profile</NavLink>
            </li>
          </ul>
        </div>
        <Link to='/' className='text-4xl font-bold'>
            Green Nest
        </Link>
      </div>
      <div className='navbar-center '>
         <ul className='menu menu-horizontal px-1 hidden lg:flex'>
          <li className='font-bold text-2xl'>
            <NavLink to='/'>Home</NavLink>
          </li>
          <li  className='font-bold text-2xl'>
            <NavLink to='/Plants'>Plants</NavLink>
          </li>
          <li className='font-bold text-2xl'>
            <NavLink to='/My-Profile'> My Profile</NavLink>
          </li>
        </ul>
      </div>
      <div className='navbar-end gap-5'>
        <FaCircleUser/>
        <NavLink to='/auth/login' className='btn btn-outline font-bold text-xl'>
          Login
        </NavLink>
        <NavLink to='/auth/Register' className='btn btn-outline font-bold text-xl'>
          Register
        </NavLink>
      </div>
    </div>
    );
};

export default Navbar;