const express = require("express")
const indexRouter = express.Router()
const userRouter = require("./user.router")
const tokenRouter = require("./token.router");
const basketRouter = require("./basket.router");
const categoryRouter = require("./category.router");
const productsRouter = require("./products.router");
const salesmanRouter = require("./salesman.router");


indexRouter.use("/users", userRouter)

indexRouter.use("/basket", basketRouter)

indexRouter.use("/category", categoryRouter)

indexRouter.use("/products", productsRouter)

indexRouter.use("/salesman", salesmanRouter)

indexRouter.use("/tokens", tokenRouter)


module.exports = indexRouter