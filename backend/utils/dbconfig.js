import mongoose from "mongoose";
// import { configDotenv } from "dotenv";
// configDotenv({
//     path: './.env'
// })


const connectdb = async ()=>{
    try {        
        const conn = await mongoose.connect(process.env.MONGODB)
        console.log(`MongoDB connected: ${conn.connection.host}`);
        
    } catch (error) {
        console.log(`Error in connecting to database: ${error.message}`);
    }

}

export default connectdb;