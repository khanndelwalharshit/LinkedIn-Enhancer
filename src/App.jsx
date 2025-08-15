
import React from 'react';
import {Routes,Route} from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./App.css";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
const App = () => {
  return (
    <>
    <Navbar/>
      <div className='container mx-auto w-full py-24 px-5'>
        <Routes>
        <Route path="/signup" element={<Signup />}/>
        <Route path="/login" element={<Login />}/>
        </Routes>
      </div>
      <Footer />
    </>
  )
}

export default App;