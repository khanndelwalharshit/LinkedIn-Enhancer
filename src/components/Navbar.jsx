import React, { useContext } from 'react';
import { Link , useLocation } from "react-router-dom";
import {assets} from "../assets/assets";
import {useState} from "react";
const Navbar = () => {
    const location = useLocation();
    const currentPath = location.pathname;
  return (
   <nav className=' bg-blue-200 fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-4 '>
    <div>
        <Link to={"/"}>
        <img src={assets.logo} className="w-38 md:w-30" alt="" />
        </Link>
    </div>

    <ul className='hidden md:flex items-center gap-6'>
     <Link to={"/"} className={`font-medium text-gray-900 ${currentPath === "/" ? "border-b-2 border-blue-800" : ""
 }`}>
      Home 
     </Link>
     <Link 
     to={"/profile"} className={`font-medium text-gray-900 ${currentPath === "/profile" ? "border-b-2 border-blue-800" : ""
 }`}>
    Profile Builder
    </Link>
    <Link to={"/tools"} className={`font-medium text-gray-900 ${currentPath === "/tools" ? "border-b-2 border-blue-800" : ""
 }`}> Tools </Link>
 <Link to={"/job"} className={`font-medium text-gray-900 ${currentPath === "/job" ? "border-b-2 border-blue-800" : ""
 }`}> Job Tracker </Link>
    </ul>
    <div className='flex items-center justify-center gap-5 md:gap-6'>
        <Link to={"/login"} 
        className="bg-black text-white rounded-md px-4 py-1" >
        Login
        </Link>
          </div>
   </nav>
  );
};

export default Navbar;