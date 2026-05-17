const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => { 
  try {
    const accessToken = req.cookies.accessToken
    if (!accessToken) {
      return res.status(401).json({ message: "Token does not exist" })
    }

    const decoded = jwt.verify(accessToken, process.env.JWT_SECRET)
    req.user = decoded
    next()

  } catch (err) {
    console.log(err)
    return res.status(401).json({ message: "Token is invalid or expired" })
  }
}

module.exports = { authMiddleware }