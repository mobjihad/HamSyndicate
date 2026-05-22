import express, { type Application, type Request, type Response } from 'express'
import config from './config';
import { logger } from './middleware/logger';
import { globalErrorHandler } from './middleware/globalErrorHandler';
import userRoutes from "./api/routes/user.routes"



const app: Application = express();

app.use(logger);
app.use(express.json());


app.get("/", (req : Request, res: Response)=>{

    res.status(200).json({
        message:"Express Server Test",
        "Author":"M.O.B. Jihad"
    })

})

// app.post("/api/CreateUser", async(req: Request , res : Response)=>{

//     const {name,phone,email,password,age} = req.body; 

//     try{ 
//     const result = await pool.query(`
        
//         INSERT INTO users(name,phone,email,password,age) VALUES($1,$2,$3,$4,$5) RETURNING * 
        
//         `, [name,phone,email,password,age])

//         res.status(201).json({
//             success:true,
//             message:"User Created",
//             data: result.rows[0]
//         })
//     }catch(err: any){
//         res.status(501).json({
//             success:false,
//             message: err.message,
//             error: err
            
//         })
//     }

//     })


//  app.get("/api/users", async(req : Request , res: Response)=>{


//         try{

//             const users = await pool.query(`
                
//                 SELECT * FROM users 

//                 `)

//                 if(users.rows.length===0){

//                      res.status(500).json({
//                     success:false,
//                     message: "Users Not found",
//                     data: []
//                 })

//                 }

//                 res.status(200).json({
//                     success:true,
//                     message: "Users found",
//                     data: users.rows
//                 })

//         }catch(err: any){


//                 res.status(500).json({
//                     success:false,
//                     message: err.message,
//                     error: err
//                 })

//         }

//  })

//  app.get("/api/users/:id", async(req : Request , res: Response)=>{

//    const {id} = req.params;
//         try{

//             const users = await pool.query(`
                
//                 SELECT * FROM users WHERE id=$1 

//                 `,[id])

//                   if(users.rows.length===0){

//                      res.status(404).json({
//                     success:false,
//                     message: "Users Not found",
//                     data: []
//                 })}

//                 res.status(200).json({
//                     success:true,
//                     message: "Users found",
//                     data: users.rows[0]
//                 })

//         }catch(err: any){


//                 res.status(500).json({
//                     success:false,
//                     message: err.message,
//                     error: err
//                 })

//         }

//  })


//  app.put("/api/editUser/:id", async(req: Request , res : Response )=>{

//     const {name,phone,email,password,age,is_active} = req.body ; 
//     const {id} = req.params ; 

//           try{
            
//             const user = await pool.query(`
                
//                 UPDATE users SET name=COALESCE($1,name),phone=COALESCE($2, phone),email=COALESCE($3, email) ,password=COALESCE($4, password),age=COALESCE($5,age), is_active=COALESCE($6, is_active) WHERE id=$7 RETURNING *                
//                 `, [name,phone,email,password,age, is_active, id])


//                 if(user.rows.length===0){

//                     res.status(404).json({
//                     success: false, 
//                     message: "User not valid"
//                 })
//                 }

//                 res.status(201).json({
//                     success: true, 
//                     message: "User Updated",
//                     data: user.rows[0]
//                 })

//             }catch(err : any ){

//                 res.status(500).json({
//                     success: false, 
//                     message: err.message
//                 })
//             }

//  })

//  app.delete("/api/usersDelete/:id" , async(req: Request, res: Response)=>{

//                 const {id } = req.params ;

//                 try{
//                     const user = await pool.query(`
                        
//                         DELETE FROM users WHERE id=$1 

//                         `,[id])

//                         if(user.rowCount===0){

//                             res.status(404).json({
//                             success: false, 
//                             message: "User not valid"

//                         })}

//                     res.status(200).json({
//                     success:true,
//                     message: "Users Deleted"
                    
//                 })  

//                 }catch(err : any){
//                     res.status(500).json({
//                     success: false, 
//                     message: err.message
//                 })
//             }

                


//  })




app.use(userRoutes); 
app.use(globalErrorHandler);
export default app  

