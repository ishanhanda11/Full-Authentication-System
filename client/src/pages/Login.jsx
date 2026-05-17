import React, { useState } from "react";
import api from "../services/axios";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { toast } from 'react-toastify'
import { useEffect } from "react";
const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState("signup");
  const Context = useContext(AuthContext)
  const {isLoggedIn, setIsLoggedIn, getUserData, userData} = Context

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();


    if (state === "signup") {
      try {
        const result = await api.post("/api/auth/register", {
          name,
          email,
          password,
        });
        if(result){
            setIsLoggedIn(true)
            await getUserData() 
            console.log("Register successful");
            console.log(result.data);
            toast.success(result.data.message)
            navigate("/");
        }

       
      } catch (err) {
        console.log(err);
        toast.error(err.response.data.message)
      }
    } else {
      try {
        const result = await api.post("/api/auth/login", {
          email,
          password,
        });
        if(result){
            setIsLoggedIn(true)
            await getUserData() 
            console.log("Login successful");
            console.log(result.data);
            navigate("/");
        }

        
      } catch (err) {
        console.log(err);
        toast.error(

          err.response?.data?.message || "Something went wrong"
        )
      }
    }
  };

 useEffect(()=>{
  isLoggedIn && userData  && navigate('/')
 })
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-950 px-4">
      
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8 text-white"
      >
        
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {state === "signup" ? "Create Account" : "Welcome Back"}
          </h1>

          <p className="text-gray-400 mt-2">
            {state === "signup"
              ? "Join our coding community 🚀"
              : "Login to continue coding 💻"}
          </p>
        </div>

        {/* Name */}
        {state === "signup" && (
          <div className="mb-5">
            <label
              htmlFor="name"
              className="block text-sm font-medium mb-2"
            >
              Name
            </label>

            <div className="relative">
              <img
                src={assets.person_icon}
                alt="person"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-70"
              />

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-gray-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 outline-none transition duration-300 placeholder:text-gray-500"
              />
            </div>
          </div>
        )}

        {/* Email */}
        <div className="mb-5">
          <label
            htmlFor="email"
            className="block text-sm font-medium mb-2"
          >
            Email
          </label>

          <div className="relative">
            <img
              src={assets.mail_icon}
              alt="mail"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-70"
            />

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-gray-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 outline-none transition duration-300 placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-4">
          <label
            htmlFor="password"
            className="block text-sm font-medium mb-2"
          >
            Password
          </label>

          <div className="relative">
            <img
              src={assets.lock_icon}
              alt="lock"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-70"
            />

            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-gray-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 outline-none transition duration-300 placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Forgot Password */}
        {state === "login" && (
          <div className="flex justify-start mb-5">
            <p onClick={()=>navigate('/reset-password')} className="text-sm text-cyan-400 cursor-pointer hover:text-cyan-300 hover:underline transition duration-300">
              Forgot Password?
            </p>
          </div>
        )}

        {/* Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-[1.02] hover:shadow-xl transition duration-300 font-semibold text-lg"
        >
          {state === "signup" ? "Register" : "Login"}
        </button>

        {/* Bottom Text */}
        <p className="text-center text-gray-400 text-sm mt-6">
          {state === "signup"
            ? "Already have an account?"
            : "Don't have an account?"}

          <span
            onClick={() =>
              setState(state === "signup" ? "login" : "signup")
            }
            className="text-cyan-400 cursor-pointer hover:underline ml-1"
          >
            {state === "signup" ? "Login" : "Register"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;