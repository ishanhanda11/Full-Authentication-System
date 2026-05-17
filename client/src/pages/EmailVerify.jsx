import React, { useContext, useEffect, useRef, useState } from 'react'
import api from '../services/axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import AuthContext from '../context/AuthContext'

const EmailVerify = () => {

  const navigate = useNavigate()
  const {userData,  isLoggedIn} = useContext(AuthContext)
  const inputRefs = useRef([])

  const [otp, setOtp] = useState(new Array(5).fill(""))

  const handleChange = (e, index) => {

    const value = e.target.value

    // Allow only numbers
    if (isNaN(value)) return

    const newOtp = [...otp]

    // Store only one digit
    newOtp[index] = value.substring(value.length - 1)

    setOtp(newOtp)

    // Move to next input
    if (value && index < 4) {
      inputRefs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (e, index) => {

    if (
      e.key === 'Backspace' &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1].focus()
    }
  }

  const verifyEmail = async () => {

    const otpValue = otp.join("")

    console.log(otpValue)

    try {

      const { data } = await api.post(
        '/api/auth/verify-email',
        {
          otp: otpValue
        }
      )

      toast.success("Email has been verified")

      navigate('/')

      console.log(data)

    } catch (err) {

      console.log(err)

      toast.error(
        err.response?.data?.message || "Something went wrong"
      )
    }
  }

  useEffect(()=>{
    isLoggedIn && userData && userData.verified && navigate('/')
  },[isLoggedIn, userData])

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-950 px-4'>

      <div className='w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 text-white'>

        {/* Heading */}
        <div className='text-center mb-8'>
          <h1 className='text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>
            Verify Email
          </h1>

          <p className='text-gray-400 mt-3 text-sm sm:text-base'>
            Enter the 5-digit OTP sent to your email address
          </p>
        </div>

        {/* OTP Inputs */}
        <div className='flex justify-center gap-3 mb-8'>

          {otp.map((digit, index) => (
            <input
              key={index}
              type='text'
              maxLength='1'
              value={digit}

              ref={(el) => (inputRefs.current[index] = el)}

              onChange={(e) => handleChange(e, index)}

              onKeyDown={(e) => handleKeyDown(e, index)}

              className='w-14 h-14 text-center text-xl font-bold rounded-2xl bg-white/10 border border-gray-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 outline-none transition duration-300'
            />
          ))}

        </div>

        {/* Verify Button */}
        <button
          onClick={verifyEmail}
          className='w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-[1.02] hover:shadow-xl transition duration-300 font-semibold text-lg'
        >
          Verify Email
        </button>

        {/* Resend */}
        <p className='text-center text-gray-400 text-sm mt-6'>
          Did not receive the code?
          <span className='text-cyan-400 cursor-pointer hover:underline ml-1'>
            Resend OTP
          </span>
        </p>

      </div>
    </div>
  )
}

export default EmailVerify