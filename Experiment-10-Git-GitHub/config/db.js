import mongoose from "mongoose";

/**
 * Establishes connection to MongoDB using the provided connection URI.
 */
export async function connectDatabase(uri) {
  await mongoose.connect(uri);
  console.log("MongoDB connected");
}
