import express from 'express';
import { getAllEmployees } from '../controllers/employeeController.js';
import { createEmployee } from '../controllers/employeeController.js';


const router = express.Router();

router.get('/', getAllEmployees)
router.post('/', createEmployee)

export default router;