import mongoose from "mongoose";
import dotenv from "dotenv";

const connDb = async () =>{
    try{
        const conn = await mongoose.connect(process.env.mongoURI)
    }catch(err){
        console.log(err);
    }
}

export default connDb;