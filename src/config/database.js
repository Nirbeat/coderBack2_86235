import { connect } from "mongoose";
import { env } from "./env.js";

export async function connectDB() {
    return await connect(env.MONGO_URL);
}