import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import api from "../services/axios";
import { toast } from "react-toastify";
const Navbar = () => {
  const navigate = useNavigate();

  const context = useContext(AuthContext);

  const { isLoggedIn, setIsLoggedIn, userData, setUserData } = context;

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/login");
  };
  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      const result = await api.get("/api/auth/logout");
      setIsLoggedIn(false);
      setUserData(null);
      toast.success(result.data.message);
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };
  const sendOtp = async () =>{
    try{
      const {data} = await api.post('/api/auth/send-verify-otp')
      if(data.success){
        toast.success('Otp has been sent to your email')
        navigate('/email-verify')
      }
    }catch(err){

    }
  }
  return (
    <div className="w-full flex justify-between items-center px-6 sm:px-24 py-5 absolute top-0 z-50">
      {/* Logo */}
      <img
        src={assets.logo}
        alt="logo"
        className="w-32 sm:w-36 cursor-pointer hover:scale-105 transition duration-300"
      />

      {/* Logged In */}
      {isLoggedIn ? (
        <div className="relative group">
          {/* Avatar */}
          <div className="w-11 h-11 flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-lg font-bold shadow-lg cursor-pointer hover:scale-105 transition duration-300">
            {userData?.name?.[0]?.toUpperCase()}
          </div>

          {/* Dropdown */}
          <div className="absolute hidden group-hover:block top-10 right-0 pt-3 z-20">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl min-w-[180px] overflow-hidden text-white">
              <ul className="flex flex-col">
                {!userData?.verified && (
                  <li
                    onClick={sendOtp}
                    className="px-5 py-3 hover:bg-gray-200 text-black cursor-pointer transition duration-300"
                  >
                    Verify Email
                  </li>
                )}

                <li
                  className="px-5 py-3 hover:bg-red-500/20 text-red-300 cursor-pointer transition duration-300"
                  onClick={handleLogout}
                >
                  Logout
                </li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={handleLogin}
          className="flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-7 py-3 text-gray-800 font-medium hover:bg-white/20 hover:scale-105 shadow-lg transition duration-300"
        >
          Login
          <img src={assets.arrow_icon} alt="arrow icon" className="w-4" />
        </button>
      )}
    </div>
  );
};

export default Navbar;
