const prisma = require('../db/db')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const transporter = require('../config/nodemailer')
const register = async(req,res)=>{
    const {name, email, password} = req.body
    if(!name || !email || !password){
        return res.status(400).json({message: "please write name, email and password"})
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/

    if (!emailRegex.test(email)) {
    return res.status(400).json({
    success: false,
    message: "Invalid email format"
    })
    }
    if(password.length < 8){
      return res.status(400).json({message:"password must be atleast 8 characters"})
    }
    
    try{
        const doesUserAlreadyExist = await prisma.user.findUnique({where:{
        email
             }})
        if(doesUserAlreadyExist){
        return res.status(400).json({message: "user Already exists please login"})
         }
       const hashedPassword = await bcrypt.hash(password,10)
       const user = await prisma.user.create({data:{
        name,
        email,
        password: hashedPassword
       }})
       const accessToken = jwt.sign({id:user.id}, process.env.JWT_SECRET,{expiresIn:"1d"})
       res.cookie('accessToken',accessToken,{
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        maxAge: 1 * 24 * 60 * 60 * 1000
       })
       // SENDING WELCOME EMAIL:
       const mailOptions = {
        from: process.env.SENDER_EMAIL,
        to: email,
        subject: "Welcome to our website, have a good day!",
        text: `Welcome to our website. Your account has been created with email id: ${email}`
       }
       await transporter.sendMail(mailOptions)
       res.status(201).json({message:"user created successfully", data:{
        id: user.id,
        email: user.email,
        name: user.name
       }})
    }catch(err){
        console.log(err.message)
        res.status(400).json({message:"error creating user"})
    }
}

const login = async(req,res)=>{
    const {email, password} = req.body
    if(!email || !password){
        return res.status(400).json({message: "please write email and password both"})
    }
    try{
    const user = await prisma.user.findUnique({where:{
        email
    }})
    if(!user){
        return res.status(400).json({message: "user does not exist"})
    }
    const matchPassword = await bcrypt.compare(password, user.password)
    if(!matchPassword){
        return res.status(400).json({message: "password is incorrect"})
    }
    const accessToken = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn:"1d"})
    res.cookie('accessToken',accessToken,{
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        maxAge: 1 * 24 * 60 * 60 * 1000
       })

    res.status(200).json({message:"user logged in successfully", data:{
        id: user.id,
        email: user.email,
        name: user.name
       }})

    }catch(err){
        console.log(err)
        return res.status(500).json({ message: "Something went wrong" }) 
    }

}

const logout = async (req,res)=>{
    const token = req.cookies.accessToken 
    if(!token){
        return res.status(401).json({message:"token not found"})
    }
    try{
        res.clearCookie('accessToken',{
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        })
        return res.status(200).json({message: "logged out successfully"})
    }catch(err){
        console.log(err)
    }
    
}
/**
 * Send the user otp in the email
 * @route /api/auth/send-verify-otp
 */
const sendVerifyOtp = async(req,res)=>{
    const userId = req.user.id
    try{
    const user = await prisma.user.findUnique({where:{id:userId}})
    if(user.isVerified){
        return res.json({success:false, message:"user is already verified"})
    }
      const otp = String(Math.floor(10000 + Math.random() * 90000))
      await prisma.user.update({
      where: { id: userId },
      data: {
        verifyOtp: otp,
        verifyOtpExpireAt: new Date(Date.now() + 1 * 60 * 60 * 1000),
      },
    });
      const mailOptions = {
        from: process.env.SENDER_EMAIL,
        to: user.email,
        subject: "Account Verification OTP",
        text: `your otp is ${otp}. Verify your account using this OTP.`
       }
       await transporter.sendMail(mailOptions)
       res.json({success:true,message:"OTP has been sent to your email"})
    }catch(err){
        console.log(err)
    }
   
}


const verifyEmail = async (req, res) => {
  const userId = req.user.id
  const { otp } = req.body;
  if (!otp) {
    return res.status(400).json({ message: "Please provide the OTP" });
  }

  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user || user.isVerified || user.verifyOtp !== otp) {
      return res.status(400).json({ message: "Invalid OTP or user not found" });
    }

    if (user.verifyOtpExpireAt < Date.now()) {
      return res.status(400).json({ message: "OTP has expired" });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: {
        isVerified: true,
        verifyOtp: null,
        verifyOtpExpireAt: null,
      },
    });

    return res.status(200).json({ success: true, message: "Email verified successfully" });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

const isAuthenticated = async(req,res)=>{
    try{
        return res.json({success:true, message:"User is authenticated"})
    }catch(err){
        res.json({success:false, message:err.message})
    }
}

const passwordResetOtp = async (req, res) => {
  const {email} = req.body
  try {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" })
    }

    const otp = String(Math.floor(10000 + Math.random() * 90000))

    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetOtp: otp,
        resetOtpExpireAt: new Date(Date.now() + 1 * 60 * 60 * 1000),
      },
    })

    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: "Password Reset OTP",
      text: `Your OTP is ${otp}. Reset your account's password using this OTP.`,
    }

    await transporter.sendMail(mailOptions)
    return res.status(200).json({ success: true, message: "Password reset OTP sent successfully" })

  } catch (err) {
    console.log(err)
    return res.status(500).json({ message: "Error sending OTP" })
  }
}

const resetPassword = async (req, res) => {
  const { otp, email, password } = req.body

  if (!otp || !email || !password ) {
    return res.status(400).json({ message: "Please provide OTP, email and password" })
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      return res.status(404).json({ message: "User does not exist" })
    }

    if (user.resetOtp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" })
    }

    if(user.email !== email){
         return res.status(400).json({ message: "Invalid email" })
    }

    if (new Date(user.resetOtpExpireAt) < new Date()) {
      return res.status(400).json({ message: "OTP has expired" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        resetOtp: null,
        resetOtpExpireAt: null,
      },
    })

    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: "Password Reset Successful",
      text: `Your password for account ${user.email} has been reset successfully. Not you? Please contact support immediately.`,
    }

    await transporter.sendMail(mailOptions)
    return res.status(200).json({ success: true, message: "Password reset successfully" })

  } catch (err) {
    console.log(err)
    return res.status(500).json({ message: "Error resetting the password" })
  }
}
module.exports = {register,login,logout,sendVerifyOtp,verifyEmail,isAuthenticated,passwordResetOtp, resetPassword}