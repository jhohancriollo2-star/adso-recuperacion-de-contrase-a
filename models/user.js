import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    nombre: { type: String, required: true, uppercase: true, trim: true },
    apellido: { type: String, required: true, uppercase: true, trim: true },
    telefono: { type: String, required: true, trim: true },
    correo_electronico: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    codigoRecuperacion: String,
    codigoexpiracion: Date,
    rol: { type: String, enum: ["admin", "usuario"], default: "usuario" }
}, { timestamps: true });

// Encriptar la contraseña antes de guardar
userSchema.pre("save", async function(next) {
    // Solo encriptamos si la contraseña fue creada o modificada
    if (!this.isModified("password")) return next();

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

const user = mongoose.model("User", userSchema);
export default user;