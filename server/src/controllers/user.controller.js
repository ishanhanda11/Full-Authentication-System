const prisma = require('../db/db')

const getUserData = async(req,res)=>{
    const userId = req.user.id
    try{
        const user = await prisma.user.findUnique({where:{id: userId}})
        if(!user){
            return res.json({success: false, message: "user not found"})
        }
        res.status(200).json({
  success: true,
  message: "user fetched successfully",
  user: {
    name: user.name,
    email: user.email,
    verified: user.isVerified
  }
})
    }catch(err){
        console.log(err)
        res.json({success: false, message:"error fetching user"})
    }
}

module.exports = {getUserData}