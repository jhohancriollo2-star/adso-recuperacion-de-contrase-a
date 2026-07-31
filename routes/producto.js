import { Router } from 'express';
import { verificarToken, soloAdmin } from "../middlewares/auth.middleware.js";
import { getProducPorId, getProductos, crearProducto, actualizarProducto, eliminarProducto } from "../controllers/producto.js";

const router = Router();

// Rutas publicas
router.get("/productos", getProductos);
router.get("/productos/:id", getProducPorId);

// Rutas protegidas
router.post("/productos", verificarToken, soloAdmin, crearProducto);
router.put("/productos/:id", verificarToken, soloAdmin, actualizarProducto);
router.delete("/productos/:id", verificarToken, soloAdmin, eliminarProducto);

export default router;