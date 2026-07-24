import User from '../models/user.js'; // Asegúrate de que el nombre del archivo sea correcto

// Crear un nuevo usuario
export const registrarUsers = async (req, res) => {
    try { 
        const { nombre, apellido, telefono, correo_electronico, password } = req.body;

        // Validamos que todos los campos estén presentes
        if (!nombre || !apellido || !telefono || !correo_electronico || !password) {
             return res.status(400).json({ msg: "todos los campos son obligatorios" });
        }
        
        // Usamos User (con mayúscula)
        const existeUsers = await User.findOne({ correo_electronico });
        
        if (existeUsers) {
            return res.status(400).json({ msg: "el usuario ya existe" });
        }

        // Creamos el usuario correctamente
        const nuevoUser = new User({
            nombre,
            apellido,
            telefono, // Corregido: antes decía 'teefono'
            correo_electronico,
            password
        });

        // Guardamos el usuario en la base de datos 
        await nuevoUser.save();
        res.status(201).json({ msg: "usuario registrado" });

    } catch (error) {
        console.log(error); // MUY IMPORTANTE: esto te mostrará el error real en la terminal
        res.status(500).json({ msg: "error al registrar el usuario" });
    }
};