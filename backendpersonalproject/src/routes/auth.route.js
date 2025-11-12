import { Router } from "express";
import { validateBodyMiddleware } from "../middlewares/validate.middleware.js";
import { getMe ,login, register } from "../controllers/auth.controller.js";
import authenticateMiddleware from "../middlewares/authenticate.middleware.js";


const authRouter = Router()

//register
authRouter.post('/register', register)

//login
authRouter.post('/login',login)

authRouter.get('/me', authenticateMiddleware, getMe)

export default authRouter;