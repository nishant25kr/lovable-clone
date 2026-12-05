import { Router } from "express";
import { userroute } from "./userRoutes";

export const route = Router()

route.use('/user',userroute)
route.use('/health',(req,res)=>{
    res.status(200).json({message:"ok"})
})