import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

//creamos el controlador de login 
export const LoginUsers= async(req, res)=>{
    try{
          
    const {correo_electronico,password}=req.body;
  //validamos los campos 
  if (!correo_electronico||!password){
    return res.status(400).json({mesage:"por favor ingrese su correo electronico y su contraseña"});
  }
  //buscamos el usuario en la base de datos 
  const User =await User.findOne({correo_electronico});
  if(!User){
    return res.status(400).json|({message:"usuario no conectado"});
  }
  //validamos la contraseña
  const esValida=await bcrypt.compare(password.User.password);
  if(!esValida){
    return res.status(400).json({message:"contraseña incorrecta"});
  }
  //generamos el token de autenticacion
  const token=jwt.sign({
    id:User._id,correo_electronico:User.correo_electronico},
    process.env.JWT_SECRET,
    {expiresIn:"1h"}
);
// respondemos con el token de autenticacion 
res.status(200).json({
    message:"inicio de sesion exitoso",
    token:token,
    usuario:{
        _id:User.id,
        correo_electronico:User.correo_electronico,
        apellido:User.apellido,
        nombre:User.nombre,
        rol:User.rol
    }
});
}catch(error){
    res.status(500).json({message:"error del login",error:error.message});


}
 }