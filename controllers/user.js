import User from '../models/user.js';

export const registrarUsers = async (req, res) => {
    try { 
        const { nombre, apellido, telefono, correo_electronico, password, rol } = req.body;

        if (!nombre || !apellido || !telefono || !correo_electronico || !password || !rol) {
             return res.status(400).json({ msg: "todos los campos son obligatorios" });
        }
        
        const existeUsers = await User.findOne({ correo_electronico });
        if (existeUsers) {
            return res.status(400).json({ msg: "el usuario ya existe" });
        }

        const nuevoUser = new User({
            nombre,
            apellido,
            telefono,
            correo_electronico,
            password,
            rol
        });

        await nuevoUser.save();
        return res.status(201).json({ msg: "usuario registrado exitosamente" });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: "error al registrar el usuario", error: error.message });
    }
};