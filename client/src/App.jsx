import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import EmailVerify from './pages/EmailVerify'
import ResetPassword from './pages/ResetPassword'
 import { ToastContainer} from 'react-toastify';
import AppContextProvider from './context/AppContextProvider'

const App = () => {
  return (
    <AppContextProvider>

      <Router>
        <ToastContainer/>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/email-verify' element={<EmailVerify />} />
          <Route path='/reset-password' element={<ResetPassword />} />

          <Route
            path='*'
            element={<h1>This route does not exist</h1>}
          />
        </Routes>
      </Router>

    </AppContextProvider>
  )
}

export default App