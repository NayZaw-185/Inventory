import express from 'express';
import authmiddle from '../middleware/authmiddleware.js';
import { addorder,getOrders } from '../controller/ordercontroller.js';
const router = express.Router();

router.post('/add',authmiddle,addorder);
router.get("/",authmiddle,getOrders);
// router.put('/:id',authmiddle,updateProducts);
// router.delete('/:id',authmiddle,deleteProduct);

export default router; 