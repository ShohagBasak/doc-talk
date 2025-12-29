import React from 'react';
import logo from '../../assets/logo.png';
import { Link, NavLink } from 'react-router';
import './Navbar.css';

const Navbar = () => {

    const links = <>
        <NavLink className={({ isActive }) => `transition ${isActive ? "border-b-3 border-black font-bold" : "border-b-4 border-transparent"}`} to='/'><li className='text-[15px] p-4' href='/'>Home</li></NavLink> 
        <NavLink className={({ isActive }) => `transition ${isActive ? "border-b-3 border-black font-bold" : "border-b-4 border-transparent"}`} to='/booking'><li className='text-[15px] p-4'>Bookings</li></NavLink>
        <NavLink className={({ isActive }) => `transition ${isActive ? "border-b-3 border-black font-bold" : "border-b-4 border-transparent"}`} to='/blog'><li className='text-[15px] p-4'>Blog</li></NavLink>
        <NavLink className={({ isActive }) => `transition ${isActive ? "border-b-3 border-black font-bold" : "border-b-4 border-transparent"}`} to='/contact'><li className='text-[15px] p-4'>Contact</li></NavLink>
    </>

    return (
        <nav className='lg:w-11/12 mx-auto'>
            <div className="navbar">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <a className="flex items-center gap-1 hover:bg-transparent!" href= '/'>
                        <img src={logo} alt="" className='w-8' />
                        <h2 className='text-xl font-bold'>DocTalk</h2>
                    </a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn btn-primary rounded-full">Emergency</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;