import {Router} from "express"
import { alluser, createUser, loggedIn } from "../controllers/user.controller";
import { auth } from "../../middleware/auth";

const router = Router(); 

router.post("/api/CreateUser",createUser);
router.post("/api/userLogin", loggedIn); 
router.get("/api/users", auth(), alluser);
router.get("/api/users/:id", ()=>{});
router.put("/api/editUser/:id", ()=>{});
router.delete("/api/usersDelete/:id" , ()=>{});

export default router