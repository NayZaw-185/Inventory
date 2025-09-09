import express from 'express';
import authmiddle from '../middleware/authmiddleware.js';
import {addProducts,getProducts,updateProducts,deleteProduct} from '../controller/productscontroller.js';

const router = express.Router();

router.post('/add',authmiddle,addProducts);
router.get('/',authmiddle,getProducts);
router.put('/:id',authmiddle,updateProducts);
router.delete('/:id',authmiddle,deleteProduct);

export default router; 