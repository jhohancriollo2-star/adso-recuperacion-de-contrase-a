import producto from "../models/productos.js";

export const getProductos = async (req, res) => {
    try {
        const productos = await producto.find();
        return res.status(200).json(productos);
    } catch (error) {
        return res.status(500).json({ message: "error al obtener los productos", error: error.message });
    }
};

export const getProducPorId = async (req, res) => {
    try {
        const product = await producto.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "producto no encontrado" });
        }
        return res.status(200).json(product);
    } catch (error) {
        return res.status(500).json({ message: "error al obtener el producto", error: error.message });
    }
};

export const crearProducto = async (req, res) => {
    try {
        const { productoid, nombre, descripcion, precio, imagen, categoria, stock } = req.body;
        
        const nuevoProducto = new producto({
            productoid, nombre, descripcion, precio, imagen, categoria, stock
        });

        await nuevoProducto.save();

        return res.status(201).json({
            message: "producto creado exitosamente",
            producto: nuevoProducto
        });
    } catch (error) {
        return res.status(500).json({ message: "error al crear el producto", error: error.message });
    }
};

export const actualizarProducto = async (req, res) => {
    try {
        const productoActualizado = await producto.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!productoActualizado) {
            return res.status(404).json({ message: "producto no encontrado" });
        }
        return res.status(200).json({ message: "producto actualizado exitosamente", producto: productoActualizado });
    } catch (error) {
        return res.status(500).json({ message: "error al actualizar el producto", error: error.message });
    }
};

export const eliminarProducto = async (req, res) => {
    try {
        const productoEliminado = await producto.findByIdAndDelete(req.params.id);
        if (!productoEliminado) {
            return res.status(404).json({ message: "producto no encontrado" });
        }
        return res.status(200).json({ message: "producto eliminado exitosamente" });
    } catch (error) {
        return res.status(500).json({ message: "error al eliminar el producto", error: error.message });
    } 
};