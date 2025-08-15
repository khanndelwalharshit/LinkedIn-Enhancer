import React from 'react'
import {assets} from "../assets/assets";
import { Link } from "react-router-dom";
import {useState} from "react";

const Login = () => {
   const [formData , setFormData]=useState({
        firstName:"",
        lastName:"",
        email:"",
        password:"",
    });
    const handleChange=(e)=> {
        console.log("e", e.target.name,e.target.value);
        setFormData({ ...formData,[e.target.name]: e.target.value });
    };

 const submitHandler = (e)=>{
    e.preventDefault();
    console.log("formdata",formData);
 };
  return (
    <div className='flex flex-col md:flex-row items-center justify-center gap-12 mt-12'>
      <div className="max-w-md w-full h-[350px] md:h-[500px]">
      <img src={assets.login} alt="signup" />
    </div>
    <div>
      <h1 className='text-3xl font-bold text-black'>Login into Account</h1>
      <p className='text-black text-base'>Please Enter Details</p>
      <form onSubmit={submitHandler} className='my-6 flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <label htmlFor="">Email</label>
        <input 
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        className='outline-none border-2 border-black-600 py-1 p-3 rounded-md' />
      </div>
      <div className='flex flex-col gap-1'>
        <label htmlFor="">Password</label>
        <input 
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        className='outline-none border-2 border-black-600 py-1 p-3 rounded-md' />
      </div>
      <button className='bg-blue-900 text-white py-2 rounded-md cursor-pointer'>Signin</button>
      <p>Don't have an account ? {" "}<Link to="/signup" className="text-blue-900">
       Signup Here 
       </Link>{" "}</p>
      </form>
    </div>
    </div>
  );
};


export default Login;