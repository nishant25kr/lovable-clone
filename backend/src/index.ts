import "dotenv/config"
import express from "express"
import { route } from "./routes"
import cors from 'cors'
const app = express()

app.use(cors())

app.use(express.json())

app.use('/api/v1', route)

app.post('/es', (req, res) => {
    // const message = agentOrchestrator.get(req.query.projectId);
})

app.listen(3000, () => {
    console.log('server is up')
})