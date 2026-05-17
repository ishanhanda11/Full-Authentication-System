const express = require('express')
const router = express.Router()
const authController = require('../controllers/auth.controller')
const {authMiddleware} = require('../middleware/auth.middleware')

router.post('/register',authController.register)

router.post('/login',authController.login)

router.get('/logout',authController.logout)

router.post('/send-verify-otp',authMiddleware,authController.sendVerifyOtp)
router.post('/verify-email', authMiddleware, authController.verifyEmail)
router.post('/is-authenticated',authMiddleware,authController.isAuthenticated)
router.post('/reset-password-otp',authController.passwordResetOtp)
router.post('/reset-password-verify',authController.resetPassword)

module.exports = router