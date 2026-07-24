import {Router} from "express";
import{
    getProductos,
    getProductoporId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from "../controllers/producto.js";

const router=Router();

router.get("/productos",getProductos);
router.get("/productos/:id",getProductoporId);
router.post("/productos",crearProducto);
router.put("/productos/:id",actualizarProducto);
router.delete("/productos/:id",eliminarProducto);

export default router;