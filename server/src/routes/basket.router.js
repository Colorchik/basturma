const express = require("express")
const { basket , Products , Users} = require("../../db/models")
const verifyAccessToken = require("../middleware/verifyAccessToken")

const basketRouter = express.Router()


basketRouter.get('/',verifyAccessToken, async(req, res) => {
    const user = res.locals.user
    try {
    // const product = await basket.findAll({
    //     attributes: [ 'user_id',  'total_amount', 'products_id' ],
        
    // });
    
    const product = await Users.findByPk(user.id ,{
        include: [{
            model: Products,
            as:"shop" ,
            through:  { 
                attributes:['total_amount','cuantity']
            }
        }] 
        
    })

    res.status(200).json(product);
    } catch (error) {
    console.error('Ошибка получения колод', error);
    res.status(500).json({ error: 'Server совсем error' });
    }
})

basketRouter.post("/", async(req, res) => {
    

    try {
        console.log('req.body', req.body)

        const { user_id,  total_amount, products_id } = req.body;
        
        console.log( user_id, total_amount, products_id )
        
        const basketNew = await basket.findOne({
                where:{ products_id:products_id , user_id:user_id }
        })
        
        if(basketNew){
            const temp = basketNew.total_amount += Number(total_amount)
            const quantity = basketNew.cuantity += 1

            await basketNew.update( { total_amount: temp ,cuantity: quantity   })
            await basketNew.save();
            return res.status(201).json(basketNew)
        }

    const newProduct = await basket.create({
        user_id: user_id,
        total_amount: total_amount,
        products_id: products_id,
        
    });

    return res.status(201).json({
        message: "продукт добавлен",
        Product: newProduct,
    });
    } catch (err) {
        console.log("err",err)
    return res.status(500).send(err);
    }
})

module.exports = basketRouter