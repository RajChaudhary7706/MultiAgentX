import express from "express"
import dotenv from "dotenv"
import connectdb from "./config/db.js"
import agentRouter from "./routes/agent.router.js"

dotenv.config()

const PORT = process.env.PORT
const app = express()

app.use(express.json())

app.use("/", agentRouter)

app.use((err, req, res, next) => {
    console.log(err)
    if (err.status) {
        return res.status(err.status).json(err.data)
    }
    return res.status(500).json({ message: `agent error ${error}` })
})

app.get('/api/agent', (req, res) => {
    res.json({ message: "Hello from agent services" })
})

app.listen(PORT, () => {
    console.log(`agent started at ${PORT}`)
    connectdb()
})