import { Router } from 'express';
import createOrder from '../controllers/order';
import { createOrderValidator } from '../middlewares/validators';

const router = Router();

router.post('/', createOrderValidator, createOrder);

export default router;
