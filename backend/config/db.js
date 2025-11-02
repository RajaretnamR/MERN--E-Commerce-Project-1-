
import mongoose from "mongoose";

export async function connectDB(uri) {
    try{

        if(!uri) throw new Error("Missing MONGODB_URI");

        await mongoose.connect(uri, {
            dbName: "Stoz_store"
        });

        console.log("DB CONNECTED...")



 
    }catch(error) {
        console.log("MONGO ERROR" , error.message);
        process.exit(1);
    }

    
}