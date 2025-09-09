import express from 'express';
import authmiddle from '../middleware/authmiddleware.js';
import { getData } from '../controller/dashboardcontroller.js';

const router = express.Router();


router.get("/",authmiddle,getData);

export default router; 