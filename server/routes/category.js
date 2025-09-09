import express from 'express';
import  {addcategory,getCategories,updateCategories,deleteCategory}  from '../controller/category.js';
import authmiddle from '../middleware/authmiddleware.js';

const router = express.Router();

router.post('/add',authmiddle,addcategory);
router.get('/',authmiddle,getCategories);
router.put('/:id',authmiddle,updateCategories);
router.delete('/:id',authmiddle,deleteCategory);

export default router;