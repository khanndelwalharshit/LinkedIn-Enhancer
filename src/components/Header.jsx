
import React from 'react';
import { Link } from "react-router-dom";
import {assets} from "../assets/assets";

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row gap-12 items-center justify-around bg-[#F3F2F3] text-gray-900">
        <div className="flex flex-col items-start justify-center gap-3">
      <h3 className="text-2xl font-semibold">Classic Exclusive</h3>
      <h1 className="text-5xl font-bold">Women's Collections</h1>
      <p> upto 40% OFF</p>
      <Link to="/shop" className="bg-black text-white px-6 py-2 rounded-md">
    Shop Now      
  </Link>
    </div>
    <div>
        <img src={assets.hero_img} className="w-full h-[400px] md:h-[600px]" alt="" />
    </div>
    </div>
  );
};

export default Header;