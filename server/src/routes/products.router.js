const express = require("express")
const { Products } = require("../../db/models")
const productsRouter = express.Router()

productsRouter.get('/', async(_, res) => {
    try {
    const product = await Products.findAll({
        attributes: [ 'id', 'name',  'meat_type', 'image_url', 'price_per_kg' , 'description' , 'salesman_id'],
        
    });
    res.status(200).json(product);
    } catch (error) {
    console.error('Ошибка получения колод', error);
    res.status(500).json({ error: 'Server совсем error' });
    }
})

productsRouter.get("/:id", async(req, res) => {
    try{
    const exerciseId =  parseInt(req.params.id);
    if (isNaN(exerciseId)){
        return res.status(400).json({error:"Нет id иди ищи"})
    }
    const exercise = await Products.findByPk(exerciseId,{
        attributes: ['id', 'name',  'meat_type', 'image_url', 'price_per_kg' , 'description' , 'salesman_id']
    });

    if(exercise.length === 0){
        return res
            .status(404)
            .json({error: 'вопросов нет, а должны'}) 
    }
    res.json(exercise);
    } catch (error){
        console.error("ошибка получения вопросов", error);
        res.status(500).json({error: 'оишбка на получение одного упражнения'})
    }
})

productsRouter.post("/", async(req, res) => {
    

    try {
        console.log('req.body', req.body)
        const { name,  meat_type, image_url, price_per_kg , description , salesman_id } = req.body;
        
        console.log(name, meat_type, image_url, price_per_kg, description, salesman_id)

    const newProduct = await Products.create({
        name: name,
        meat_type: meat_type,
        image_url: image_url,
        price_per_kg: price_per_kg,
        description: description,
        salesman_id: salesman_id,
    });

    return  res.status(201).json({
        message: "продукт добавлен",
        Product: newProduct,
    });
    } catch (err) {
    return res.status(500).send(err);
    }
})

productsRouter.put("/:id", async(req, res) => {
    try {
    const id = parseInt(req.params.id);
    const { name,  meat_type, image_url, price_per_kg , description  } = req.body;

    const exercise = await Products.findByPk(id);

    if (!exercise) {
        res.status(404).json({ message: "упражнение не найдено" });
    }
    const updated = await Products.update({ name,  meat_type, image_url, price_per_kg , description  }, { where: { id } });

    if (!updated[0]) {
        res.status(404).json({ message: "не валидные данные" });
    }
    await exercise.reload();
    res.status(200).json(exercise);
    } catch (error) {
    res.status(400).json({ message: error });
    }
})

productsRouter.delete("/:id", async(req, res) => {
    console.log("Много много ошибок",req.params.id)
    try {
    const id = parseInt(req.params.id);
    console.log(id)
    const findEx = await Products.findByPk(id);
    console.log(findEx)
    if (findEx) {
        const deletedExercise = await Products.destroy({ where: { id } });
        res.status(200).json({ message: "Упражнение удалено" });
    } else {
        throw new Error("Не удалость удалить упражнение");
    }
    } catch (error) {
    res.status(404).json({ message: error.message });
    }
})


module.exports = productsRouter