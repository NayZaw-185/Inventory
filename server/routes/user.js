import express from 'express';
import authmiddle from '../middleware/authmiddleware.js';
import { addUser,getUsers,deleteUser,getUser,updateUserProfile} from '../controller/usercontroller.js';
const router = express.Router();

router.post('/add',authmiddle,addUser);
router.get('/',authmiddle,getUsers);
router.delete('/:id',authmiddle,deleteUser);
router.get('/profiles',authmiddle,getUser);
router.put('/profiles',authmiddle,updateUserProfile);
export default router;