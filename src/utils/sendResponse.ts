import type { Response } from "express";


export function sendResponse<T>(res: Response, {message , data ,err }:{message: unknown , data?: T , err?:boolean }, status = 200):void{


        res.status(status).json({
           success: err? false : true, 
           message : message ,
           data: err? undefined : data
           
        })
}