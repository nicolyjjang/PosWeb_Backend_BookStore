import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ override: true });

async function pool() {
  await mongoose.connect(process.env.MONGODB_CONNECTION);
  return mongoose.connection;
} 

export default pool;
