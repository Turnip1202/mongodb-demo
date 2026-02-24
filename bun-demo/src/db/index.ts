import { MongoClient } from "mongodb";

const MONGO_URI = process.env.MONGO_URI || "mongodb://admin:password123@localhost:27017/";
const DB_NAME = "elysia_db";

export const client = new MongoClient(MONGO_URI);
export const db = client.db(DB_NAME);

export const connectDB = async () => {
    try {
        await client.connect();
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("MongoDB connection error:", error);
    }
};
