import express from "express"
import { QueueInputSchema } from "./types"
import { prisma } from "../../packages/database/src/index"
import axios from "axios"

const app = express()
app.use(express.json())

app.listen(3001)

app.post('/message/push', async (req, res) => {
    console.log(req.body)
    const parsedData = QueueInputSchema.safeParse(req.body)

    if (!parsedData.success) {
        return res.status(411).json({
            message: "Validation failed"
        })
    }

    let response;

    try {

        const project = await prisma.project.findUnique({
            where: {
                id: parsedData.data.projectId
            }
        })

        if (!project) {
            return res.status(409).json({
                message: "Invalid projectId"
            })
        }
        console.log(project)

        if (project.aliveAgentNodeId) {
            console.log("inside if")
            const node = await prisma.workerNode.findUnique({
                where: {
                    id: parsedData.data.projectId
                }
            })

            if (!node) {
                throw new Error("Node not found")
            }

            await axios.post(`${node.ip}/message/push`, {
                projectId: parsedData.data.projectId,
                prompt: parsedData.data.prompt
            })
        } else {
            console.log("inside else")
            const nodes = await prisma.workerNode.findMany({ orderBy: { cpu: 'asc' } })
            console.log("inside else")
            const assignedNode = nodes[0] ?? await prisma.workerNode.create({
                data: {
                    ip: "192.168.1.16",
                    cpu: 80,
                    ram: 80
                }
            })

            console.log("inside else")
            await prisma.project.update({
                where: {
                    id: parsedData.data.projectId
                },
                data: {
                    aliveAgentNodeId: assignedNode.id
                }
            })

            console.log("inside else")
            response = await axios.post(`http://${assignedNode.ip}:8080/message/push`, {
                projectId: parsedData.data.projectId,
                prompt: parsedData.data.prompt
            })

            if (!response) {
                return res.status(411).json({
                    message: "something went wrong"
                })
            }
        }

        return res.status(200).json({
            message: response.data.message,
            url: response.data.url
        })

    } catch (error: any) {
        console.log("error", error.message)

    }


})