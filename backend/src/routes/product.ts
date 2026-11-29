import { Router } from 'express';
import { returnAllProducts, createProduct } from '../controllers/product';
import { createProductValidator } from '../middlewares/validators';

const router = Router();
router.get('/', returnAllProducts);

router.post('/', createProductValidator, createProduct);

export default router;
