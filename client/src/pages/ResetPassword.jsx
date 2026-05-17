import React, { useRef, useState } from "react";
import api from "../services/axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const [step, setStep] = useState("email");
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [otp, setOtp] = useState(new Array(5).fill(""));

  const inputRefs = useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value;

    if (isNaN(value)) return;

    const newOtp = [...otp];

    newOtp[index] = value.substring(value.length - 1);

    setOtp(newOtp);

    if (value && index < 4) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const sentPasswordOtp = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/api/auth/reset-password-otp", {
        email,
      });
      if (data.success) {
        toast.success("otp sent successfully");
        setStep("password");
      }
    } catch (err) {
      toast.error(err.message);
    }
  };
  const resetPassword = async () => {
    try {
      const otpValue = otp.join("");
      const { data } = await api.post("/api/auth/reset-password-verify", {
        otp: otpValue,
        email,
        password: newPassword,
      });
      if (data.success) {
        toast.success(data.message);
        navigate("/");
      }
    } catch (err) {
      console.log(err);
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-950 px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 text-white">
        {/* Step 1 */}
        {step === "email" ? (
          <>
            {/* Heading */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Reset Password
              </h1>

              <p className="text-gray-400 mt-3 text-sm sm:text-base">
                Enter your email to receive OTP
              </p>
            </div>

            {/* Email Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-gray-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 outline-none transition duration-300 placeholder:text-gray-500"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={sentPasswordOtp}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-[1.02] hover:shadow-xl transition duration-300 font-semibold"
              >
                Send OTP
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Step 2 */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Verify OTP
              </h1>

              <p className="text-gray-400 mt-3 text-sm sm:text-base">
                Enter OTP email and your new password
              </p>
            </div>

            {/* OTP */}
            <div className="flex justify-center gap-3 mb-6">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  value={digit}
                  ref={(el) => (inputRefs.current[index] = el)}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-14 h-14 text-center text-xl font-bold rounded-2xl bg-white/10 border border-gray-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 outline-none transition duration-300"
                />
              ))}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-gray-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 outline-none transition duration-300 placeholder:text-gray-500"
              />
              <label className="block text-sm font-medium mb-2">
                New Password
              </label>

              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-gray-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 outline-none transition duration-300 placeholder:text-gray-500"
              />
            </div>
            <button
              onClick={sentPasswordOtp}
              className="w-full py-3 rounded-xl border border-white/20 hover:bg-white/10 transition duration-300 font-semibold mb-5"
            >
              Resend OTP
            </button>

            {/* Verify Button */}
            <button
              onClick={resetPassword}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-[1.02] hover:shadow-xl transition duration-300 font-semibold text-lg"
            >
              Reset Password
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
