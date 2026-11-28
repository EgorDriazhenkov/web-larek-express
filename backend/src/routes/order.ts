import { createOrder} from '../controllers/order'
import { Router } from 'express';
import { createOrderValidator } from '../middlewares/validators'

const router = Router();

router.post('/',createOrderValidator, createOrder);

export default router;