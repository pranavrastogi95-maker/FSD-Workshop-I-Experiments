import mongoose from "mongoose";

/**
 * Establishes MongoDB connection via Mongoose.
 */
export async function connectDatabase(uri) {
  await mongoose.connect(uri);
  console.log("MongoDB connected");
}
