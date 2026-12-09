import { prisma } from "@repo/database"
import { GoogleGenAI, type GoogleGenAIInteraction } from "@google/genai";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { bashExecute, ExecuteWeatherTool, tools } from "./tools";
import {Sandbox} from 'e2b'
import { readDirectoryFiles } from "./config";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const repoPath = resolve(Bun.argv[2] ?? process.cwd());

if (!existsSync(repoPath)) {
    console.error("Path does not exist: " + repoPath);
    process.exit(1);
}

export class Agent {

    private projectId: string
    public message: any[]
    private destroy: any
    private sandbox: Sandbox;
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
                projectId: this.projectId
            }
        })

        this.message = messages

        const project = await prisma.project.findUnique({
            where:{
                id:this.projectId
            }
        })

        const sandbox = await Sandbox.connect(project?.activeSandboxId!);
        this.sandbox = sandbox
        const host = this.sandbox.getHost(3000)
        const url = `https://${host}`
        console.log("init")
        return url
    }

    async agentLoop() {
        console.log("message",this.message)

        // while (1) {
        //     const input = this.message.map((entry) => {
        //         if (typeof entry === "string") {
        //             return {
        //                 type: "user_input" as const,
        //                 content: [{ type: "text" as const, text: entry }]
        //             };
        //         }

        //         if (entry && typeof entry === "object" && "contents" in entry) {
        //             const text = typeof entry.contents === "string"
        //                 ? entry.contents
        //                 : JSON.stringify(entry.contents);

        //             return {
        //                 type: entry.role === "assistant" ? "model_output" as const : "user_input" as const,
        //                 content: [{ type: "text" as const, text }]
        //             };
        //         }

        //         return entry;
        //     });

        //     const interaction:GoogleGenAIInteraction = await ai.interactions.create({
        //     model: "gemini-3.6-flash",
        //     input,
        //     tools: tools
        // });
        // console.log(interaction)

        // this.message.push(...interaction.steps)

        // const fcStep = interaction.steps.filter(s => s.type === "function_call");

        // if (fcStep.length == 0) {
        //     process.stdout.write(String(interaction.output_text));
        //     break;
        // }

        // for (const step of fcStep as any[]) {
        //     let result = [];

        //     //git it access to weather tool.
        //     if (step.name == "get_current_weather") {
        //         const res = ExecuteWeatherTool(step.arguments.location)
        //         result.push(res)
        //     }

        //     //git it access to bash terminal.
        //     if (step.name == "bash"){
        //         const res = await bashExecute(step.arguments.command,repoPath)
        //     }
        //     else {
        //         result.push({ error: `Unknown tool: ${step.name}` })
        //     }

        //     this.message.push({
        //         type: 'function_result',
        //         name: step.name,
        //         call_id: step.id,
        //         result: [{ type: 'text', text: JSON.stringify(result) }]
        //     })
        // }
        // }

        // while (this.pendingMessages.length != 0) {
        //     this.message.push(this.pendingMessages.pop)
        //     while (1) {
        //     const input = this.message.map((entry) => {
        //         if (typeof entry === "string") {
        //             return {
        //                 type: "user_input" as const,
        //                 content: [{ type: "text" as const, text: entry }]
        //             };
        //         }

        //         if (entry && typeof entry === "object" && "contents" in entry) {
        //             const text = typeof entry.contents === "string"
        //                 ? entry.contents
        //                 : JSON.stringify(entry.contents);

        //             return {
        //                 type: entry.role === "assistant" ? "model_output" as const : "user_input" as const,
        //                 content: [{ type: "text" as const, text }]
        //             };
        //         }

        //         return entry;
        //     });

        //     const interaction:GoogleGenAIInteraction = await ai.interactions.create({
        //     model: "gemini-3.6-flash",
        //     input,
        //     tools: tools
        // });
        // console.log(interaction)

        // this.message.push(...interaction.steps)

        // const fcStep = interaction.steps.filter(s => s.type === "function_call");

        // if (fcStep.length == 0) {
        //     process.stdout.write(String(interaction.output_text));
        //     break;
        // }

        // for (const step of fcStep as any[]) {
        //     let result = [];

        //     //git it access to weather tool.
        //     if (step.name == "get_current_weather") {
        //         const res = ExecuteWeatherTool(step.arguments.location)
        //         result.push(res)
        //     }

        //     //git it access to bash terminal.
        //     if (step.name == "bash"){
        //         const res = await bashExecute(step.arguments.command,repoPath)
        //     }
        //     else {
        //         result.push({ error: `Unknown tool: ${step.name}` })
        //     }

        //     this.message.push({
        //         type: 'function_result',
        //         name: step.name,
        //         call_id: step.id,
        //         result: [{ type: 'text', text: JSON.stringify(result) }]
        //     })
        // }
        // }
        // }

        
        const path = process.cwd().concat('/React-TodoList');
        console.log("path",path)
        const files = readDirectoryFiles(path);
        await this.sandbox.files.write(files);

        const res1 = await this.sandbox.commands.run("npm i", {
            timeoutMs:0, 
        });
        const res2 = await this.sandbox.commands.run("npm start",{
            background: true,
            timeoutMs: 0,
        })
            
     console.log(res1,res2)

        this.destroy()
    }


}