import{Router} from 'express';
import {verificarToken,soloAdimn} from"../middlewares/auth.middleware.js";
import{
    getProducPorId,
    getProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from "../controllers/producto.js";

const router=Router();

//Rutas publicas: culaquira puede ver el menu, incluso sin iniciar secion
router.post("/productos", getProductos);
router.get("/productos/:id", getProducPorId);

//rutas protegidas: hay que estar logeado y tener rol admin 
router.post("/productos", verificarToken, soloAdmin, crearProducto);
router.put("/productos/:id", verificarToken, soloAdmin, actualizarProducto);
router.delete("/productos/:id", verificarToken, soloAdmin, eliminarProducto);

export default router;
