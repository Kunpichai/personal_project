import express from 'express';
import  requireAuth  from '../middlewares/authenticate.middleware.js'; 
import { createBooking, deleteBooking, getBookingHistory, updateBooking } from '../controllers/booking.controller.js';
import authenticateMiddleware from '../middlewares/authenticate.middleware.js';

const bookingRouter = express.Router();

bookingRouter.post('/', requireAuth, createBooking); 
bookingRouter.get('/history', authenticateMiddleware,getBookingHistory);
bookingRouter.delete("/:id", authenticateMiddleware, deleteBooking);
bookingRouter.patch("/:id", authenticateMiddleware, updateBooking);

export default bookingRouter;