import type { Request, Response } from "express";
import userService from "../services/user.service";
import { sendResponse } from "../../utils/sendResponse";
import { singToken } from "../../utils/jwt";

export const createUser = async(req: Request , res: Response) =>{

      const {name,phone,email,password,age,role} = req.body; 

        const user =await userService.createUser({name,phone,email,password,age,role});

        if(!user){
            sendResponse(res, {message: "Unable to create user" },400)
            return
        }

        sendResponse(res, {message:"User Created",data:user}, 201)
}

export const loggedIn = async(req: Request , res : Response)=>{

            const {email , password} = req.body ; 

            const user = await userService.userLogin(email,password); 

            if(!user){

                sendResponse(res, {message: "Unable to log in , password or email incorrect" },401)
                     return
 
                   }

                
                  const {accessToken , refreshToken} =  singToken(user)

                  res.cookie("refreshToken" , refreshToken, {

                    secure:false,
                    httpOnly: true,
                    sameSite:"lax"

                  } )

                  const result = {
                    user: user,
                    accestoken:accessToken,
                    refreshtoken: refreshToken
                  }

                   sendResponse(res, {message:"User Logged In",data:result}, 200)
}

export const alluser= async(req : Request , res: Response) =>{

              const users = await userService.getAllUser();

              if(!users){

                sendResponse(res,{
                  message:"No user found",               
                }, 401)
              }

              sendResponse(res, {
                message: "Successfull",
                data:users
              })

}