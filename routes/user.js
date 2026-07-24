import express from 'express';
//importamos el controlador de usuarios 

import{registrarUsers}from "../controllers/user.js"

const router= express.Router();

//ruta de registrar
router.post("/registrar",registrarUsers);
export default router;
