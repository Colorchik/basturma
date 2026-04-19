const express = require("express")
const categoryRouter = express.Router()
const { category } = require("../../db/models")

categoryRouter.get('/', (_, res) => {
    res.json({ message: 'категории работают' })
})


categoryRouter.get('/cat', async( req , res) => {
    try {
            const allcateg = await category.findAll()
            res.json(allcateg)
        } catch (error) {
            console.log("Категори не получил: ", error.message);
            res.status(400).end()
            return;
        }

    
})


module.exports = categoryRouter