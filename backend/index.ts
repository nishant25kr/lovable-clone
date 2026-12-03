import "dotenv/config"
import { Sandbox } from "@e2b/code-interpreter"
import express from "express"
import { prisma } from "@repo/database"

const app = express()
app.use(express.json())

app.post("/prompt",async(req,res) => {
    let agentDb = prisma.project.findFirst({
        where:{
            id: req.body.id
        }
    })

    if(!agentDb){
        agentDb = await Sandbox.create({})
        templaet: ""
    }
})
  
