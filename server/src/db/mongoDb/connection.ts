import mongoose from "mongoose";
import DB_NAME from "../../constants";


import dns from "node:dns/promises"
dns.setServers(["1.1.1.1", "1.0.0.1"]);

const connectMongoDB = async (): Promise<void> => {
    try {
        const connection = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        console.log("MongoDB connected successfully to database:", connection.connection.host || DB_NAME);
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};

export default connectMongoDB;