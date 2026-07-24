import "dotenv/config";
import express from 'express';
import { conectarDB } from './db/db.js';
import userRoutes from "./routes/user.js";
import  LoginRoutes  from "./routes/login.js";
import recuperarRoutes from "./routes/recuperar.js";

const app = express();
conectarDB();

// Middleware
app.use(express.json());

//rutas de usuario
app.use("/usuario",userRoutes);
//rutas de login
app.use("/login",LoginRoutes);


//rutas de recuperar
app.use("/recuperar",recuperarRoutes);




const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto: ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});