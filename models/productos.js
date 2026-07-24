import mongoose from "mongoose";

const productoSchema = new mongoose.Schema({
    producto:{type: String, required: true, uppercase: true, trim: true},
    nombre:{type: String, required: true, uppercase: true, trim: true},
    descripcion:{type:string, required:true, trim:true},
    precio:{type:number, required:true},
    imagen:{type:String, required:true},
    categoria:{type:strring, trim:true},
    stock:{type:number, default:0},
},{timestamps:true});

const producto = mongoose.model("Producto", productoSchema);
export default producto;