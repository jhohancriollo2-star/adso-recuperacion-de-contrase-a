import express from 'express';
import { LoginUsers } from '../controllers/login.js'; // <-- Faltaban estas llaves

const router = express.Router();

// ruta de login de usuarios 
router.post("/", LoginUsers);

export default router;