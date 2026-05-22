import {neon} from "@neondatabase/serverless"
import config from "../config";

export const sql = neon(config.connectionString) ; 


const initDb = async() => {

    try{
       await sql`
         
                CREATE TABLE IF NOT EXISTS users(
                id SERIAL PRIMARY KEY,
                name VARCHAR(50),
                phone VARCHAR(20),
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                age INT,
                is_active BOOLEAN DEFAULT true,
                role VARCHAR(20) NOT NULL DEFAULT 'user',
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
                
                )         
            `
            await sql`
                CREATE TABLE IF NOT EXISTS hams(
                id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                callsign VARCHAR(20) NOT NULL,
                lyear VARCHAR(30) NOT NULL

                )
            
            `
            await sql`

                CREATE TABLE IF NOT EXISTS blogs(
                id SERIAL PRIMARY KEY,
                hamId INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                content TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
                
                )
        
        `    
            console.log("Tables Created");

       }catch(err){
        console.log(err); 
       }
       
}

export default initDb