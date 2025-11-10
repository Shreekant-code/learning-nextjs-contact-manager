import mongoose from "mongoose";

const db_connect = async () => {
    try {
        if (mongoose.connection.readyState >= 1) {
            return;
        }   
        await mongoose.connect("mongodb://localhost:27017/contact");
        console.log("MongoDB connected");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        throw error;
    }   
}

export default db_connect;