import "dotenv/config";
import express from 'express';
import { conectarDB } from './db/db.js';

// Importación de rutas
import userRoutes from "./routes/user.js";
import LoginRoutes from "./routes/login.js";
import recuperarRoutes from "./routes/recuperar.js";
import productRoutes from "./routes/producto.js";

const app = express();

// Conexión a la base de datos
conectarDB();

// Middlewares
app.use(express.json());

// Rutas
app.use("/usuario", userRoutes);
app.use("/login", LoginRoutes);
app.use("/recuperar", recuperarRoutes);
app.use("/api", productRoutes);

// Arranque
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto: ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});