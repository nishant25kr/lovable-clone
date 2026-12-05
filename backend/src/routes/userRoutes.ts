import { Router, type Request, type Response } from "express";
import { SignIn, SignUp } from "../controllers/userControllers";

export const userroute = Router()

//todo: comlete all route in http backend
userroute.post('/signup',SignUp)

userroute.post('/signin',SignIn)

userroute.get('/health',(req,res)=>{
    res.status(200).json({message:"Hello from user route"})
})



