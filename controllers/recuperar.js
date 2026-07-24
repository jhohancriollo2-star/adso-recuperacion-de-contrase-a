import User from "../models/user.js";
import nodemailer from "nodemailer";
import   dotenv from "dotenv";

dotenv.config();

//configuara el transporte del correo
const transporte =nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS,
    },
});

//funcion para generar el codigo
const generarCode=()=>{
    return Math.floor(10000 +Math.randon()*9000).toString();
};
//funcion de solicitar el codigo
export const solicitarCodigo =async(req,res)=>{
    try{
    const {correo_electronico}=req.body
    //validar que el campo este presente
    if(!correo_electronico){
        return res.status(400).json({message:"el corrreo electronico es requerido"});
    }
    //buscar el usuario por correo electronico
    const usuario = await User.findOne({correo_electronico});
    if (!usuario){
        return res.status(404).json({message:"usuario no encontrado"});
    }
    //generar el codigo
    const codigo=generarCode();
    //guardar el codigo en la base de datos 
    usuario.codigoRecuperacion=codido;
    usuario.codigoexpiracion= Date.now()+ 900000;
    await usuario.save();
     //creamos o construimos el correo electronico que vamos a enviar 
     const  mailOptions={
        from:process.env.EMAIL_USER,
        to:usuario.correo_electronico,
        suject:"codigo de recuperacion -santv",
        thml:`
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333333;">
                <div style="text-align: center; margin-bottom: 30px;">
                    <h2 style="color: #4F46E5; margin: 0;">🛍️ TechStore Pro</h2>
                </div>
                
                <h3 style="color: #333333;">Recuperación de Contraseña</h3>
                
                <p>Hola <strong>${usuario.nombre || 'Usuario'}</strong>,</p>
                
                <p>Recibimos una solicitud para restablecer tu contraseña.</p>
                
                <p>Tu código de verificación es:</p>
                
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                            padding: 30px 20px; 
                            border-radius: 10px; 
                            text-align: center; 
                            margin: 30px 0;">
                    
                    <h1 style="color: #ffffff; 
                               font-size: 36px; 
                               letter-spacing: 8px; 
                               margin: 0;
                               font-family: 'Courier New', Courier, monospace;">
                        ${codigo}
                    </h1>
                </div>
                
                <p style="color: #666666; font-size: 14px;">
                    ⏱️ Este código expirará en <strong>15 minutos</strong>.
                </p>
                
                <p style="color: #666666; font-size: 14px;">
                    🔒 Si no solicitaste este cambio, ignora este email y tu contraseña permanecerá segura.
                </p>
                
                <hr style="margin: 30px 0; border: none; border-top: 1px solid #dddddd;">
                
                <p style="color: #999999; font-size: 12px; text-align: center;">
                    © 2026 TechStore Pro - Tu tienda de tecnología de confianza
                </p>
            </div>
            `
     };
     // enviar el correo electronico
     await transporte.sendMail(mailOptions);
     res.status(200).json(
        {message:"codigo de recuperacion enviado al correo electronico"});

    }catch(error){
        console.error("erroral solicitar el codigo de recuperacion:",error);
        res.status(500).json({message:"error al solicitar el codigode recuperacion"});

    }
};

//funcon para cambiar la contraseña

export const cambiarPassword=async(req,res)=>{
    try{
        const {correo_electronico,codigo,nueva_password}=req.body;
        //validamos los campos
        if(!correo_electronico||!codigo||!nueva_password){
            return res.status(400).json({message:"todos los campos son requeridos"});
        }
        //contraseña debe tener al menos 6 caracteres
        if(nueva_password.length<6){
            return res.status(400).json({message:"la contraseña debe tener al menos 6 caracteres"});
        }
        //buscar el usuaurio en la base de datos
        const usuario=await User.findOne({correo_electronico,
            codigoRecuperacion:codigo,
            codigoexpiracion:{$gt:Date.now()}
        });
        if(!usuario){
            return res.status(400).json({message:"codigo de recuperacion invalido o expirado"});
        }
        //cambiar contraseña
        usuario.password=nueva_password;
        usuario.codigoRecuperacion=null;
        usuario.codigoexpiracion=null;

        //guardar los cambios en la base de datos
        await usuario.save();

        const mailOptions={
            from:process.env.EMAIL_USER,
            to:usuario.correo_electronico,
            subject:"contraseña cambiada - santv",
            html:`
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
                    <div style="text-align: center; margin-bottom: 30px;">
                        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                                    width: 60px;
                                    height: 60px;
                                    border-radius: 50%;
                                    display: inline-flex;
                                    align-items: center;
                                    justify-content: center;
                                    margin-bottom: 20px;">
                            <span style="color: white; font-size: 30px;">✓</span>
                        </div>
                        <h2 style="color: #4F46E5; margin: 0;">Contraseña Actualizada</h2>
                    </div>
                    
                    <p>Hola <strong>${usuario.Nombre}</strong>,</p>
                    
                    <p>Tu contraseña ha sido <strong style="color: #22C55E;">actualizada exitosamente</strong> en TechStore Pro.</p>
                    
                    <p style="margin-top: 20px; padding: 15px; background: #f0fdf4; border-left: 4px solid #22C55E; border-radius: 4px;">
                        ✅ Ya puedes iniciar sesión con tu nueva contraseña
                    </p>
                    
                    <p style="color: #666; font-size: 14px; margin-top: 20px;">
                        <strong>💡 Por tu seguridad:</strong>
                    </p>
                    <ul style="color: #666; font-size: 14px;">
                        <li>Cierra sesión en otros dispositivos</li>
                        <li>No compartas tu contraseña con nadie</li>
                        <li>Usa una contraseña única para cada sitio</li>
                    </ul>
                    
                    <p style="color: #dc2626; font-size: 14px; margin-top: 20px;">
                        ⚠️ <strong>Si no realizaste este cambio,</strong> contacta a soporte inmediatamente:<br>
                        📧 soporte@techstore.com
                    </p>
                    
                    <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
                    
                    <p style="color: #999; font-size: 12px; text-align: center;">
                        © 2025 TechStore Pro - Tu tienda de tecnología de confianza
                    </p>
                </div>
            `
            
        };
        await transporte.sendMail(mailOptions);
        res.status(200).json({message:"contraseña cambiada exitosamente"});

        


    }catch(error){
        console.error("error al cambiar la contraseña:",error);
        res.starus(500).json({message:"error al cambiar la contraseña",error:error.message});

    }
}