import type { NextFunction, Request, Response } from "express";
import { sendResponse } from "../utils/sendResponse";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { findUser } from "../api/services/auth.service";
import { type Role } from "../types/index"

export const auth= (role: Role)=>{

    return async (req: Request, res: Response, next: NextFunction)=>{


    const authToken = req.headers.authorization 

    if(!authToken){

        sendResponse(res, {
            message: "Unathorized",
            err: true
        }, 401)
    }

 

    const decodedToken = await jwt.verify(authToken as string, config.jwt_secret) as JwtPayload

  
    const validUser = await findUser(decodedToken)


        if(!validUser){

            sendResponse(res,{
                message:"User not found"
            },404)
            return
        }

   
        if(!validUser?.is_active){

              sendResponse(res,{
                message:"Forbidden"
            },403)
            return
        }

        if(!(validUser?.role == role)){

            sendResponse(res,{
                message:"Not Authorised",
                err:true
            },403)
            return
        }
        
     
        next();
}
}