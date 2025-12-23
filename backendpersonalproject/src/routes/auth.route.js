import { Router } from "express";
import { login, register } from "../controllers/auth.controller.js";



const authRouter = Router()

//register
authRouter.post('/register', register)

//login
authRouter.post('/login',login)




export default authRouter;