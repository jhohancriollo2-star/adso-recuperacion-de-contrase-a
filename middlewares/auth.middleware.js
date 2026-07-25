//middlewares/auth.middleware.js
import jwt from "jsonwebtoken";
import user from "../models/user.js";

//verificar el token  y consulta el usuaro actualizado en BD
export const verificarToken =async (req, res, next) => {
    try{
        const authHerder=req.headers["authorization"];
        if(!authHerder||!authHerder.startsWith("Bearer ")){
            return res.status(401).json({message:"token requerido"});
        }
        const token =authHerader.split(" ")[1];

        //decdofica el token 
        const decoded=jwt.verify(token,process.env.JWT_SECRET);

        //consulta el ususario actualizado en la BD (por si ca,bio el rol o fue eliminado )
        const usuario=await user.findById(decoded.id).select("-password");
        if(!usuario){
            return res.status(401).json({message:"usuario no encontrado"});
        }

        //guardamos el usuario completo con req para usarlo en los conroladores
        req.usuario=usuario;
        next();

    }catch(error){
        if (error.name ==="tokenExpiredError"){
            return res.status(401).json({message:"token invalido"});
        }
        return res.status(500).json({message:"error en la autenticacion", error:error.message});

    }
    };

    //solo administradores 
    export const soloAdmin=(req, res,next )=>{
        if (req.usuario?.rol !=="admin"){
            return res.status(403).json({message:"acceso denegado: se requiere rol admin"});
        }
        next();
    };

    //solo usuarios 
    export const soloUser =(req, res,next )=>{
        if (req.usuario?.rol !=="user"){
            return res.status(403).json({message:"acceso denegado: se requiere rol user"});
        }
        next();
    };
