import z from "zod"

export const  SignInSchema = z.object({
    username: z.string(),
    password: z.string()
})

export const SignUpSchema = z.object({
    username: z.string(),
    password: z.string()
})