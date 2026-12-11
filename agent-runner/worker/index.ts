import express from "express"
import { Agent } from "./Agent"
import { prisma } from "@repo/database"

const app = express()
app.use(express.json())
app.listen(8080, () => {
    console.log('server is up')
})

const m = new Map<string, Agent>()

app.post('/message/push', async (req, res) => {
    console.log("hello there")
    const { projectId, prompt } = req.body;

    let agent = m.get(projectId)
    let url;
    try {
        if (!agent) {
            agent = new Agent(projectId, async (data: string) => {
                m.delete(projectId);
                await prisma.project.update({
                    where: {
                        id: projectId
                    },
                    data: {
                        aliveAgentNodeId: null
                    }
                })

                return res.status(200).json({
                    message: 'Agent loop started',
                    url: data
                })

            })

            url = await agent.initContext()
            agent.message.push(prompt)

            agent.agentLoop()
            m.set(projectId, agent)

        } else {
            agent.message.push(prompt)
        }

    } catch (error: any) {
        console.log(error.message)
        return res.status(409).json({
            message: error.message
        })
    }
})