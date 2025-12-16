import express from 'express';
import  requireAuth  from '../middlewares/authenticate.middleware.js'; 
import { createBooking, getBookingHistory } from '../controllers/booking.controller.js';
import authenticateMiddleware from '../middlewares/authenticate.middleware.js';

const bookingRouter = express.Router();

bookingRouter.post('/', requireAuth, createBooking); 
bookingRouter.get('/history', authenticateMiddleware,getBookingHistory);

export default bookingRouter;