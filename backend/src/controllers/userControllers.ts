import type { Request, Response } from 'express'
import { SignInSchema, SignUpSchema } from '../types'
import { prisma } from '@repo/database'
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { JWT_SECERET, SALT_BCRYPT } from '../config'

export const SignUp = async(req: Request, res: Response) => {
    const parsedData = SignUpSchema.safeParse(req.body)

    if(!parsedData.success){
        console.log("heool")
        return res.status(411).json({
            message:'Validation failed'
        })
    }

    try {
        const existUser = await prisma.user.findUnique({
            where:{
                username: parsedData.data.username
            }
        })

        if(existUser){
            return res.status(409).json({
                message:"User already exist"
            })
        }

        const PlainPassword = parsedData.data?.password
        const encryptedPassword = await bcrypt.hash(PlainPassword, SALT_BCRYPT)
        const user = await prisma.user.create({
            data:{
                username: parsedData.data.username,
                password: encryptedPassword
            },
            select:{
                id: true,
                username: true
            }
        })

        res.status(200).json({
            message:"User created successfully",
            user: user
        })
    } catch (error: any) {
        console.log(error.message)
        return res.status(411).json({
            message:"Failed to create user profile"
        })
    }

}

export const SignIn = async(req: Request, res:Response) => {
    const parsedData = SignInSchema.safeParse(req.body)

    if(!parsedData.success){
        return res.status(411).json({
            message:'Validation failed'
        })
    }

    try {
        const user = await prisma.user.findUnique({
            where:{
                username: parsedData.data.username
            }
        })

        if(!user){
            return res.status(409).json({
                message:"Invalid username"
            })
        }

        if(!bcrypt.compare(parsedData.data.password,user.password)){
            return res.status(401).json({
                message:"Unauthorized"
            })
        }

        const token = jwt.sign({id:user.id},JWT_SECERET)

        res.status(200).json({
            message:"User signIn successfully",
            token: token
        })
    } catch (error) {
        return res.status(411).json({
            message:"Failed to create user profile"
        })
    }

}

