import "dotenv/config"
import { Sandbox } from "@e2b/code-interpreter"
import express from "express"
import { prisma } from "@repo/database"
import axios from "axios"
import { ORCHESTRATOR_URL } from "./config"
import { route } from "./routes"

const app = express()
app.use(express.json())

app.use('/api/v1',route)




  
app.post('/es',(req,res) => {
    // const message = agentOrchestrator.get(req.query.projectId);
})

app.listen(3000,()=>{
    console.log('server is up')
});