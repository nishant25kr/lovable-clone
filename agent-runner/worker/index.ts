import express from "express"
import { Agent } from "./Agent"
import { prisma } from "@repo/database"

const app = express()
app.use(express.json())
app.listen(8080)

const m = new Map<string, Agent>()


app.get('/message/push',async(req,res) => {
    
    const {projectId,prompt } = req.body;

    let agent = m.get(projectId) 

    if(!agent){
        agent = new Agent(projectId,async()=> {
            m.delete(projectId);
            await prisma.project.update({
                where:{
                    id: projectId
                },
                data: {
                    aliveAgentNodeId: null
                }
            })
        })
        agent.initContext()
        agent.message.push(prompt)
        
        agent.agentLoop()
        m.set(projectId,agent)

    }else{
        agent.message.push(prompt)
    }

    
})

