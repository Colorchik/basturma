const express = require("express")
const tokenRouter = express.Router()
const generateToken = require('../utils/generateToken')
const cookieConfig = require('../utils/cookie.config')
const verifyRefreshToken = require('../middleware/verifyRefreshToken')
const verifyAccessToken = require('../middleware/verifyAccessToken');


tokenRouter.get('/status', verifyAccessToken, (_, res) => {
    res.json({ message: 'ok', uptime: process.uptime() })
})

tokenRouter.get("/refresh", verifyRefreshToken, (req, res) => {
    const { accessToken, refreshToken } = generateToken({ user: res.locals.user })
    console.log("CHECK");
    res
    .cookie("refreshToken", refreshToken, cookieConfig)
    .json({ accessToken, user: res.locals.user })
})

module.exports = tokenRouter