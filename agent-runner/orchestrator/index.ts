import express from "express"
import { QueueInputSchema } from "./types"
import { prisma } from "../../packages/database/src/index"
import axios from "axios"

const app = express()
app.use(express.json())

app.listen(3001)

// {
//   projectId: "50",
//   prompt: "create a todo app",
// }



app.post('/message/push',async (req, res) => {
    console.log(req.body)
    const parsedData = QueueInputSchema.safeParse(req.body)

    if(!parsedData.success){
        return res.status(411).json({
            message:"Validation failed"
        })
    }

    try {

        const project = await prisma.project.findUnique({
            where:{
                id:parsedData.data.projectId
            }
        })

        if(!project){
            return res.status(409).json({
                message:"Invalid projectId"
            })
        }
        console.log(project)

        if(project.aliveAgentNodeId){
            console.log("inside if")
            const node = await prisma.workerNode.findUnique({
                where:{
                    id: parsedData.data.projectId
                }
            })

            if(!node){
                throw new Error("Node not found")
            }

            await axios.post(`${node.ip}/message/push`,{
                projectId:parsedData.data.projectId,
                prompt: parsedData.data.prompt
            })
        }else{
            console.log("inside else")
            // const node = await prisma.workerNode.findMany({orderBy:{cpu : 'asc'}})
            // const assignedNode = node[0]

            // if(!assignedNode){
            //     throw new Error("No worker node found")
            // }

            // await prisma.project.update({
            //     where:{
            //         id: parsedData.data.projectId
            //     },
            //     data:{
            //         aliveAgentNodeId: assignedNode.id
            //     }
            // })

            await axios.post(`http://localhost:8080/message/push`,{
                projectId:parsedData.data.projectId,
                prompt: parsedData.data.prompt
            })
        }

    } catch (error: any) {
        console.log("error",error.message)
        
    }


})