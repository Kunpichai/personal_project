import { Router } from "express";
import { getAllBookings, updateBookingStatus } from "../controllers/admin-controller.js";

const adminRouter = Router();

adminRouter.get('/bookings', getAllBookings); 
adminRouter.patch('/booking/:id', updateBookingStatus);

export default adminRouter;