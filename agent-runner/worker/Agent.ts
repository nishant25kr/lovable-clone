import { prisma } from "@repo/database"

export class Agent {

    private projectId: string
    public message: any[]
    private destroy: any
    private pendingMessages: any[]

    constructor(projectId: string, destroy: any) {
        this.projectId = projectId,
            this.message = [],
            this.destroy = destroy,
            this.pendingMessages = []
    }

    async initContext() {
        const messages = await prisma.message.findMany({
            where: {
                id: this.projectId
            }
        })

        this.message = messages
    }

    async agentLoop() {
        console.log(this.message)
        while (1) {
            if (Math.random() < 0.5) {
                break
            }
        }

        while (this.pendingMessages.length != 0) {
            this.message.push(this.pendingMessages.pop)
            while (1) {
                if (Math.random() < 0.5) {
                    
                    break
                }
            }
        }

        this.destroy()
    }


}