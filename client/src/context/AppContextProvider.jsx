import React, { useEffect, useState} from 'react'
import api from '../services/axios'
import { toast } from 'react-toastify'

import AuthContext from './AuthContext'

const AppContextProvider = ({ children }) => {
  
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userData, setUserData] = useState(null)
  
   const getUserData = async () => {

  try {

    const { data } = await api.get('/api/user/profile')

    if (data.success) {
      setUserData(data.user)
      setIsLoggedIn(true)
      console.log(data.user)
    } else {
      toast.error(data.message)
    }

  } catch (err) {

    toast.error(
      err.response?.data?.message || "Something went wrong"
    )
  }


  }

  useEffect(()=>{
    
    
      getUserData()
    
    
  },[])
  const value = {
    isLoggedIn,
    setIsLoggedIn,
    userData,
    setUserData,
    getUserData
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AppContextProvider