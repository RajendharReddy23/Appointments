import mongoose from "mongoose";

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database connected")
    } catch (error) {
        console.log(`Error: ${error.message}`)
        console.log("Warning: Database failed to connect. Server will run but database operations will fail.")
    }
}

export default connectDB;