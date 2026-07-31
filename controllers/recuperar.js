import User from "../models/user.js";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporte = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const generarCode = () => {
    return Math.floor(10000 + Math.random() * 90000).toString();
};

export const solicitarCodigo = async (req, res) => {
    try {
        const { correo_electronico } = req.body;
        if (!correo_electronico) {
            return res.status(400).json({ message: "el correo electronico es requerido" });
        }
        
        const usuario = await User.findOne({ correo_electronico });
        if (!usuario) {
            return res.status(404).json({ message: "usuario no encontrado" });
        }
        
        const codigo = generarCode();
        usuario.codigoRecuperacion = codigo;
        usuario.codigoexpiracion = Date.now() + 900000;
        await usuario.save();

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: usuario.correo_electronico,
            subject: "Codigo de recuperacion - TechStore",
            html: `<h2>TechStore Pro</h2><p>Tu código es: <strong>${codigo}</strong></p>`
        };
        
        await transporte.sendMail(mailOptions);
        return res.status(200).json({ message: "codigo de recuperacion enviado al correo electronico" });

    } catch (error) {
        return res.status(500).json({ message: "error al solicitar el codigo de recuperacion" });
    }
};

export const cambiarPassword = async (req, res) => {
    try {
        const { correo_electronico, codigo, nueva_password } = req.body;
        
        if (!correo_electronico || !codigo || !nueva_password) {
            return res.status(400).json({ message: "todos los campos son requeridos" });
        }
        if (nueva_password.length < 6) {
            return res.status(400).json({ message: "la contraseña debe tener al menos 6 caracteres" });
        }
        
        const usuario = await User.findOne({
            correo_electronico,
            codigoRecuperacion: codigo,
            codigoexpiracion: { $gt: Date.now() }
        });
        
        if (!usuario) {
            return res.status(400).json({ message: "codigo de recuperacion invalido o expirado" });
        }

        usuario.password = nueva_password;
        usuario.codigoRecuperacion = null;
        usuario.codigoexpiracion = null;
        await usuario.save();

        return res.status(200).json({ message: "contraseña cambiada exitosamente" });

    } catch (error) {
        return res.status(500).json({ message: "error al cambiar la contraseña", error: error.message });
    }
};