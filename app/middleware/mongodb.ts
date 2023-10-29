import mongoose from "mongoose";

const MONGO_URI = process.env.NEXT_PUBLIC_MONGO_URI;

if(!MONGO_URI){
    throw new Error(
        "Please define the MONGO_URI environment variabla inside .env.local"
    )
}


declare global {
    let mongoose: any
}

let cached = global.mongoose;



const connectDB = () => {};

export default connectDB;
