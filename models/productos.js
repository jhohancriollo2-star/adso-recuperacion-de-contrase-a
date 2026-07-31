import mongoose from "mongoose";

const productoSchema = new mongoose.Schema({
    producto: { type: String, required: true, uppercase: true, trim: true },
    nombre: { type: String, required: true, uppercase: true, trim: true },
    descripcion: { type: String, required: true, trim: true },
    precio: { type: Number, required: true },
    imagen: { type: String, required: true },
    categoria: { type: String, trim: true },
    stock: { type: Number, default: 0 },
}, { timestamps: true });

const producto = mongoose.model("Producto", productoSchema);
export default producto;