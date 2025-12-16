import { Router } from "express";
import authRouter from "./auth.route.js";
import adminRouter from "./admin.route.js";

const mainRouter = Router();

mainRouter.use('/auth', authRouter)

mainRouter.use('/admin', adminRouter)

// mainRouter.use('/reservation' ,()=>{})

export default mainRouter;