import { prisma } from "@repo/database";
import axios from "axios";
import type { Request, Response } from "express";
import { E2B_API_KEY, E2B_TEMPLATE_ID, ORCHESTRATOR_URL } from "../config";
import { Sandbox } from "e2b";

export const prompt = async (req: Request, res: Response) => {
    let projectDb;
    try {

        projectDb = await prisma.project.findFirst({
            where: {
                id: req.body.id
            }
        })

        if (!projectDb) {
            projectDb = await prisma.project.create({
                data: {
                    id: req.body.id,
                    initialPrompt: req.body.prompt,
                    title: req.body.prompt,
                }
            })

        }
        if (!projectDb.activeSandboxId) {
            if (!E2B_API_KEY) {
                throw new Error("E2B_API_KEY must be set in the backend environment");
            }

            const sandbox = await Sandbox.create(E2B_TEMPLATE_ID, {
                apiKey: E2B_API_KEY
            });
            await prisma.project.update({
                where: {
                    id: req.body.id
                },
                data: {
                    activeSandboxId: sandbox.sandboxId
                }
            })
        }

        await axios.post(`${ORCHESTRATOR_URL}/message/push`, {
            projectId: req.body.id,
            prompt: req.body.prompt
        });

        res.json({ message: "queued message" })
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("Failed to process prompt:", message)
        res.status(500).json({ message: "Failed to process prompt" })
    }
}