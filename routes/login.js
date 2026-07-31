import express from 'express';
import { LoginUsers } from '../controllers/login.js';

const router = express.Router();
router.post("/", LoginUsers);
export default router;