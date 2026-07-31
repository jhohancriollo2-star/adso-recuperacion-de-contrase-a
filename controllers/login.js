import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

// Controlador de login 
export const LoginUsers = async (req, res) => {
    try {
        const { correo_electronico, password } = req.body;
        
        // Validamos los campos 
        if (!correo_electronico || !password) {
            return res.status(400).json({ message: "por favor ingrese su correo electronico y su contraseña" });
        }
        
        // Buscamos el usuario (cambiamos el nombre de la variable para que no choque con el modelo)
        const usuarioEncontrado = await User.findOne({ correo_electronico });
        if (!usuarioEncontrado) {
            return res.status(400).json({ message: "usuario no encontrado" });
        }
        
        // Validamos la contraseña
        const esValida = await bcrypt.compare(password, usuarioEncontrado.password);
        if (!esValida) {
            return res.status(400).json({ message: "contraseña incorrecta" });
        }
        
        // Generamos el token de autenticacion
        const token = jwt.sign(
            { id: usuarioEncontrado._id, correo_electronico: usuarioEncontrado.correo_electronico },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        // Respondemos con el token 
        return res.status(200).json({
            message: "inicio de sesion exitoso",
            token: token,
            usuario: {
                _id: usuarioEncontrado._id,
                correo_electronico: usuarioEncontrado.correo_electronico,
                apellido: usuarioEncontrado.apellido,
                nombre: usuarioEncontrado.nombre,
                rol: usuarioEncontrado.rol
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "error del login", error: error.message });
    }
};