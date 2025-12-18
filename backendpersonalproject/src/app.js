import compression from 'compression';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import mainRouter from './routes/main.route.js';
import notFoundMiddleware from './middlewares/not-found.Middleware.js';
import zodErrorMiddleware from './middlewares/zodError.Middleware.js';
import errorMiddleware from './middlewares/error.Middleware.js';
import bookingRouter from './routes/booking.route.js';
import authenticateMiddleware from './middlewares/authenticate.middleware.js';
import { getBookingHistory } from './controllers/booking.controller.js';
import adminRouter from './routes/admin.route.js';
import restaurantRouter from './routes/restaurant.route.js';


const app = express();

app.use(cors())

app.use(helmet())
app.use(morgan("dev"))
app.use(compression())

app.use(express.json())

app.use('/api/v1/restaurants', restaurantRouter);
app.use("/api/v1/booking", bookingRouter)
app.get('/history', authenticateMiddleware, getBookingHistory);
app.use("/api/v1", mainRouter )
app.use('/api/v1/admin', adminRouter);



//notfound middleware
app.use(notFoundMiddleware)

//error middleware
app.use(zodErrorMiddleware)
app.use(errorMiddleware)


app.use((err, req, res, next) => {
    // กำหนดสถานะและข้อความ
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';

    // ส่ง JSON Response กลับไปเสมอ
    res.status(status).json({
        error: true,
        message: message,
        status: status
    });
});



export default app;

