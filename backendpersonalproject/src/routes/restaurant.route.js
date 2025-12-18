import { Router } from 'express';
import { getRestaurantById, getRestaurants } from '../controllers/restaurant-controller.js';

const restaurantRouter = Router();

restaurantRouter.get('/', getRestaurants);
restaurantRouter.get('/:id', getRestaurantById);

export default restaurantRouter;