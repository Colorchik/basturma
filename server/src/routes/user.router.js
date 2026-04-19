const express = require("express")
const userRouter = express.Router()
const bcrypt = require("bcrypt")
const { Users } = require("../../db/models")
const generateToken = require("../utils/generateToken")
const cookieConfig = require("../utils/cookie.config")

userRouter.get("/", (req, res) => {
    res.json({ message: "ok" })
})

userRouter.post("/register", async (req, res) => {
    try {
        const { login, email, password } = req.body

        console.log("REQ.BODY: ", req.body);

        if (!(login && email && password)) {
            res.status(400).end()
            return;
        }
        
        const saltRounds = 10
        
        const hashedPassword = await bcrypt.hash(password, saltRounds)

        const [user, isCreated] = await Users.findOrCreate({
            where: { login },
            defaults: {
                login, email, password: hashedPassword
            }
        })
        
        console.log("USER: ", user.get());
        console.log("IS CREATED: ", isCreated);

        if (!isCreated) {
            res.status(409).end()
            return;
        }

        const cleanUser = user.get()
        delete cleanUser.password
        delete cleanUser.createdAt
        delete cleanUser.updatedAt
        cleanUser.role = 'Покупатель'

        const { accessToken, refreshToken } = generateToken({ user: cleanUser })
        
        res
            .cookie("refreshToken", refreshToken, cookieConfig)
            .json({ accessToken, user: cleanUser })
    } catch (error) {
        console.log("ERROR: ", error.message);
        res.status(400).end()
    }
})

userRouter.post("/login", async (req, res) => {
    try {
        const { login, password } = req.body

        console.log("REQ.BODY: ", req.body);

        const user = await Users.findOne({ where: { login }})
        console.log("USER: ", user.get());

        // compare
        const isValidPassword = await bcrypt.compare(password, user.password)
        if (!isValidPassword) {
            res.status(403).end()
            return;
        }

         const cleanUser = user.get()
        delete cleanUser.password
        delete cleanUser.createdAt
        delete cleanUser.updatedAt
        cleanUser.role = 'Покупатель'

        const { accessToken, refreshToken } = generateToken({ user: cleanUser })
        
        res
            .cookie("refreshToken", refreshToken, cookieConfig)
            .json({ accessToken, user: cleanUser })
    } catch (error) {
        console.log("ERROR: ", error.message);
        res.status(400).end()
    }
})

userRouter.get("/logout", (req, res) => {
    res
        .clearCookie("refreshToken")
        .status(200)
        .end()

})

module.exports = userRouter