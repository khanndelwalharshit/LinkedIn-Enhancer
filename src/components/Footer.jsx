import React from 'react'
import {assets } from "../assets/assets"
const Footer = () => {
  return (
    <div className='flex flex-col md:flex-row items-center justify-evenly gap-8 container mx-auto px-5 my-24 py-12 bg-black text-white rounded-md'>
      <div className="flex flex-col gap-3">
    <div>
    <img src={assets.logo} alt="" className=" bg-white w-38" />
    </div>
    <p>phone :3726217370</p>
    <p>email :7eR4@example.com</p>
    <p>insta : Linkdinshine </p>
    <p>address : 1234 , country</p>
    
      </div>
     <div>
         <h1 className="my-3 text-2xl font-semibold">Services</h1>
      <ul className="flex flex-col gap-3">
        <p>Smart Profile Analysis</p>
        <p>AI-based Resume Builder</p>
        <p>24/7 Support</p>
        <p>Secure Payments</p>
      </ul>
     </div>
     <div>
         <h1 className="my-3 text-2xl font-semibold" >Services</h1>
         <ul className="flex flex-col gap-3" > 
        <p> LinkedIn Profile Scoring</p>
        <p>LinkedIn Profile Scoring</p>
        <p> Real-time Analytics</p>
        <p>Secure Payments</p>
      </ul>
     </div>
    </div>
  );
};

export default Footer

