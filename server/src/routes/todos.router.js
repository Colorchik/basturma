const express = require("express")
const todosRouter = express.Router()
const { Todos } = require('../db/models');

todosRouter.post("/", async (req, res) => {
    try {
        const { title, content } = req.body
        const author_id = res.locals.user.id

        const raw = await Todos.create({ title, content, author_id })
        const todo = raw.get()
        delete todo.createdAt
        delete todo.updatedAt

        res.json(todo)
    } catch (error) {
        console.log("ERR WHILE ADDING TODO: ", error.message);
        res.status(400).end()
        return;
    }
})

todosRouter.get("/",  async (req, res) => {
    try {
        const allTodos = await Todos.findAll()
        res.json(allTodos)
    } catch (error) {
        console.log("ERR WHILE GETTING ALL TODOS: ", error.message);
        res.status(400).end()
        return;
    }
})

todosRouter.delete("/:todoId",  async (req, res) => {
    try {
        const { todoId } = req.params
        const raw = await Todos.findByPk(Number(todoId))
        const todo = raw.get()
        console.log("todo.author_id: ", todo.author_id);
        console.log("res.locals.user.id: ", res.locals.user.id);
        if (todo.author_id === res.locals.user.id) {
            await Todos.destroy({ where: { id: Number(todoId) } })
            res.status(204).end()
        } else {
            res.status(409).end()
        }
    } catch (error) {
        console.log("ERR WHILE DELETING TODO: ", error.message);
        res.status(400).end()
        return;
    }
})

module.exports = todosRouter