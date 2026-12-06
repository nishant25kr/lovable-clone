import { Router, type Request, type Response } from "express";
import { SignIn, SignUp } from "../controllers/userControllers";

export const userroute = Router()

userroute.post('/signup',SignUp)

userroute.post('/signin',SignIn)






