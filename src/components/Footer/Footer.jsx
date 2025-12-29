import React from 'react';
import logo from '../../assets/logo.png';
import { NavLink } from 'react-router';
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Footer = () => {

    return (
        <footer className=" flex flex-col justify-center items-center gap-5 bg-base-100 rounded py-10">
            <a className="flex items-center gap-1 hover:bg-transparent!" href='/'>
                <img src={logo} alt="" className='w-8' />
                <h2 className='text-xl font-bold'>DocTalk</h2>
            </a>
            <ul className="flex justify-center flex-wrap border-b-2 py-5 w-11/12 border-gray-200 gap-10">
                <NavLink className={({ isActive }) => `transition ${isActive ? "border-b-3 border-black font-bold" : "border-b-4 border-transparent"}`} to='/'>
                    <li className='text-[15px] p-3 rounded-2xl'>Home</li>
                </NavLink>
                <NavLink className={({ isActive }) => `transition ${isActive ? "border-b-3 border-black font-bold" : "border-b-4 border-transparent"}`} to='/booking'>
                    <li className='text-[15px] p-3'>Bookings</li>
                </NavLink>
                <NavLink className={({ isActive }) => `transition ${isActive ? "border-b-3 border-black font-bold" : "border-b-4 border-transparent"}`} to='/blog'>
                    <li className='text-[15px] p-3'>Blog</li>
                </NavLink>
                <NavLink className={({ isActive }) => `transition ${isActive ? "border-b-3 border-black font-bold" : "border-b-4 border-transparent"}`} to='/contact'>
                    <li className='text-[15px] p-3'>Contact</li>
                </NavLink>
            </ul>
            <nav>
                <div className="grid grid-flow-col gap-10">
                    <a className='hover:bg-transparent!' href='https://www.facebook.com/'>
                        <FaFacebook color='#1877F2' size={30}/>
                    </a>
                    <a className='hover:bg-transparent!' href='https://www.youtube.com/'>
                        <FaYoutube color='#FF0000' size={30}/>
                    </a>
                    <a className='hover:bg-transparent!' href='https://www.linkedin.com/'>
                        <FaLinkedin color='#0077B5' size={30}/>
                    </a>
                    <a className='hover:bg-transparent!' href='https://github.com/'>
                        <FaGithub color='#24292e' size={30}/>
                    </a>
                </div>
            </nav>
        </footer>
    );
};

export default Footer;