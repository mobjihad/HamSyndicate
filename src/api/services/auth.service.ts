import type { JwtPayload } from "jsonwebtoken";
import { sql } from "../../db";
import type { Ruser } from "../../types";


export const findUser= async (user: JwtPayload)=>{

    const {email} = user 

    const users = await sql `
       SELECT * FROM users WHERE email=${email}

    `
    if(!user){

        return null; 
    }

    return users[0]; 

}