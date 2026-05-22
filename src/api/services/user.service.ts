import { sql } from "../../db";
import type { Ruser, User } from "../../types";
import bcrypt from "bcrypt"

class userService{


    async createUser(user: Ruser & {password:string}){

        const {name,phone,email,password,age,role} = user; 
        const passhash =await bcrypt.hash(password, 10);

        const res =await sql`
        
        INSERT INTO users(name,phone,email,password,age,role) VALUES(${name},${phone},${email},${passhash},${age},COALESCE(${role}, 'user')) RETURNING * `

        return res[0];
    }

    async userLogin(email:string , pass: string ){

            const users = await sql`
            
            SELECT * FROM users WHERE email=${email}

            `
            if(!users.length){

                return null;


            }

            const {password , ...user} = users[0] as User

            const isValid = await bcrypt.compare(pass,password) ; 

            return isValid ? user : null ; 
    }
    async getAllUser(){

                const allusers = await sql`
                 SELECT * FROM users 
                `



                if(allusers.length===0){
                    return null
                }

                return allusers;
    
    }

    getUserByID(){

    }

    editUser(){

    }

    deleteUser(){

    }

}

export default new userService() 