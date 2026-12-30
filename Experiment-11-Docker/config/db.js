import mongoose from "mongoose";

/**
 * Connects Mongoose to the configured MongoDB instance.
 */
export async function connectToMongo(uri) {
  await mongoose.connect(uri);
  console.log("MongoDB connected");
}
