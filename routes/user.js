import express from 'express';
import { registrarUsers } from "../controllers/user.js";

const router = express.Router();

router.post("/registrar", registrarUsers);
export default router;