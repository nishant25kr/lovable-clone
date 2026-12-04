import "dotenv/config"
import { Sandbox } from "@e2b/code-interpreter"
import express from "express"
import { prisma } from "@repo/database"
import axios from "axios"
import { ORCHESTRATOR_URL } from "./config"

const app = express()
app.use(express.json())


app.post("/prompt",async(req,res) => {
    let projectDb ;

    projectDb = await prisma.project.findFirst({
        where:{
            id: req.body.id
        }
    })

    if(!projectDb){
        projectDb = await prisma.project.create({
            data:{
                id: req.body.id,
                initialPrompt: req.body.prompt,
                title: req.body.prompt,
            }
        })
        
    }

    if(projectDb.activeSandboxId){
        const s = Sandbox.create({
            template: "harkirat.iitr/react"
        })

        await prisma.project.update({
            where:{
                id: req.body.id
            },
            data:{
                activeSandboxId: (await s).sandboxId
            }
        })
    }
    
    await axios.post(`${ORCHESTRATOR_URL}/message/push`, {
        projectId: req.body.id,
        prompt: req.body.prompt
    });
    
    res.json({message: "queued message"})
})
  
app.post('/es',(req,res) => {
    // const message = agentOrchestrator.get(req.query.projectId);
})