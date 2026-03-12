import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT || 5000;
export const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/smart_city_complaints";
export const JWT_SECRET = process.env.JWT_SECRET || "supersecretjwtkey_change_me";
export const JWT_EXPIRES_IN = "7d";

export const UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads";

