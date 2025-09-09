import express from 'express';
import authmiddle from '../middleware/authmiddleware.js';
import { addSupplier, getSuppliers,updateSuppliers ,deleteSupplier} from '../controller/suppliercontroller.js';

const router = express.Router();

router.post('/add',authmiddle,addSupplier);
router.get('/',authmiddle,getSuppliers);
router.put('/:id',authmiddle,updateSuppliers);
router.delete('/:id',authmiddle,deleteSupplier);

export default router; 