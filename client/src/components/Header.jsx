import React from "react";
import { assets } from "../assets/assets";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

const Header = () => {
    const {userData} = useContext(AuthContext)
    
  return (
    <div className="flex flex-col items-center justify-center mt-20 px-6 text-center text-white">
      {/* Profile Image */}
      <div className="relative group">
        <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-blue-500 rounded-full blur-xl opacity-60 group-hover:opacity-100 transition duration-500"></div>

        <img
          src={assets.header_img}
          alt="header"
          className="relative w-36 h-36 rounded-full border-4 border-white shadow-2xl object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* Heading */}
      <h1 className="flex items-center gap-3 text-xl sm:text-5xl font-extrabold mt-8 mb-3 text-gray-950">
       {userData ? userData.name : "Hey Developers"}
        <img
          src={assets.hand_wave}
          alt="hand wave"
          className="w-10 animate-bounce"
        />
         
      </h1>

      {/* Subheading */}
      <h2 className="text-lg sm:text-2xl font-medium text-gray-300 mb-4">
        Welcome to our website 
      </h2>

      {/* Paragraph */}
      <p className="max-w-2xl text-sm sm:text-base text-gray-400 leading-relaxed mb-8">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
        minus a quos amet porro, aperiam optio quisquam labore quas assumenda
        aliquid cumque ullam ab accusamus eligendi debitis vel libero ex?
      </p>

      {/* Buttons */}
      <div className="flex gap-4">
        <button className="px-7 py-3 rounded-full bg-linear-to-r from-cyan-500 to-blue-600 hover:scale-105 hover:shadow-xl transition duration-300 font-semibold">
          Get Started
        </button>

        <button className="px-7 py-3 rounded-full border border-gray-500 hover:bg-white hover:text-black transition duration-300 font-semibold">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Header;
