require('dotenv').config();
const express = require('express')
const app = express()
const serverConfig = require("./server.config")
const indexRouter = require('./src/routes/index.router');

// const todosRouter = require('./routes/todos.router')

const PORT = process.env.PORT || 5000

serverConfig(app)

app.use("/api", indexRouter)
// app.use("/api/todos", verifyAccessToken, todosRouter)

app.get('/api/status', (_, res) => {
    res.json({ message: 'ok', uptime: process.uptime() })
})

app.listen(PORT, () => {
    console.log('server started on port: ', PORT)
})