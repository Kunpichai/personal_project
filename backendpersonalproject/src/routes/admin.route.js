import { Router } from "express";
import { getAllBookings, updateBookingStatus } from "../controllers/admin-controller.js";
import authenticateMiddleware from "../middlewares/authenticate.middleware.js";

const adminRouter = Router();

adminRouter.get('/bookings', authenticateMiddleware ,getAllBookings); 
adminRouter.patch('/booking/:id', authenticateMiddleware ,updateBookingStatus);

export default adminRouter;