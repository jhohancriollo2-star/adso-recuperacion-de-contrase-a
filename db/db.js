import mongoose from "mongoose";

export const conectarDB =async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅mongoDB conectado");
    }catch(error){
        console.error("❌error:",error.message);
        process.exit(1);
    }
};

