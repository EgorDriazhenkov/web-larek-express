import { returnAllProducts, createProduct } from '../controllers/product'
import { Router } from 'express';
import { createProductValidator } from '../middlewares/validators'

const router = Router();
router.get('/', returnAllProducts);

router.post('/',createProductValidator, createProduct);

export default router;