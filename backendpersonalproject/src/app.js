import compression from 'compression';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import mainRouter from './routes/main.route.js';
import notFoundMiddleware from './middlewares/not-found.Middleware.js';
import zodErrorMiddleware from './middlewares/zodError.Middleware.js';
import errorMiddleware from './middlewares/error.Middleware.js';

const app = express();

app.use(cors())
app.use(helmet())
app.use(morgan("dev"))
app.use(compression())

app.use(express.json())




app.use("/api/v1", mainRouter )



//notfound middleware
app.use(notFoundMiddleware)

//error middleware
app.use(zodErrorMiddleware)
app.use(errorMiddleware)

export default app;

