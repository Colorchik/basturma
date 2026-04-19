const express = require("express")
const salesmanRouter = express.Router()
const bcrypt = require("bcrypt")
const { salesman } = require("../../db/models")
const generateToken = require("../utils/generateToken")
const cookieConfig = require("../utils/cookie.config")

salesmanRouter.get('/', (_, res) => {
    res.json({ message: 'продавец работает' })
})

salesmanRouter.post("/register", async (req, res) => {
    try {
        const { login, email, password } = req.body

        console.log("REQ.BODY: ", req.body);

        if (!(login && email && password)) {
            res.status(400).end()
            return;
        }
        // salt
        const saltRounds = 10
        // hash
        const hashedPassword = await bcrypt.hash(password, saltRounds)

        const [user, isCreated] = await salesman.findOrCreate({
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
        cleanUser.role = 'Продавец'

        const { accessToken, refreshToken } = generateToken({ user: cleanUser })
        
        res
            .cookie("refreshToken", refreshToken, cookieConfig)
            .json({ accessToken, user: cleanUser })
    } catch (error) {
        console.log("ERROR: ", error.message);
        res.status(400).end()
    }
})

salesmanRouter.post("/login", async (req, res) => {
    try {
        const { login, password } = req.body

        console.log("REQ.BODY: ", req.body);

        const user = await salesman.findOne({ where: { login }})
        console.log("USER: ", user.get());

        
        const isValidPassword = await bcrypt.compare(password, user.password)
        if (!isValidPassword) {
            res.status(403).end()
            return;
        }

        const cleanUser = user.get()
        delete cleanUser.password
        delete cleanUser.createdAt
        delete cleanUser.updatedAt
        cleanUser.role = 'Продавец'

        const { accessToken, refreshToken } = generateToken({ user: cleanUser })
        
        res
            .cookie("refreshToken", refreshToken, cookieConfig)
            .json({ accessToken, user: cleanUser })
    } catch (error) {
        console.log("ERROR: ", error.message);
        res.status(400).end()
    }
})

salesmanRouter.get("/logout", (req, res) => {
    res
        .clearCookie("refreshToken")
        .status(200)
        .end()

})
module.exports = salesmanRouter