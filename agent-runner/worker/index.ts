import express from "express"
import { Agent } from "./Agent"
import { prisma } from "@repo/database"

const app = express()
app.use(express.json())
app.listen(8080,()=>{
    console.log('server is up')
})

const m = new Map<string, Agent>()

app.post('/message/push',async (req,res) => {
console.log("hello there")
    const {projectId,prompt } = req.body;

    const project = await prisma.project.findUnique({
        where:{
            id:projectId
        }
    })

    const activeSandboxId = project?.activeSandboxId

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
        await agent.initContext()
        agent.message.push(prompt)
        
        agent.agentLoop()
        m.set(projectId,agent)

    }else{
        agent.message.push(prompt)
    }

    
})

