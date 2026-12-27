import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Student from "./models/Student.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/studentDB";

app.use(express.json());

function sendDatabaseError(res, error) {
  if (error.name === "ValidationError" || error.code === 11000) {
    return res.status(400).json({ error: error.message });
  }
  return res.status(500).json({ error: "Internal server error" });
}

function validateObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid student ID format" });
  }
  return next();
}

app.post("/students", async (req, res) => {
  try {
    const created = await Student.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return sendDatabaseError(res, err);
  }
});

app.get("/students", async (req, res) => {
  try {
    const records = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(records);
  } catch (err) {
    return sendDatabaseError(res, err);
  }
});

app.put("/students/:id", validateObjectId, async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true
    });
    if (!updated) {
      return res.status(404).json({ error: "Student not found" });
    }
    return res.status(200).json(updated);
  } catch (err) {
    return sendDatabaseError(res, err);
  }
});

app.delete("/students/:id", validateObjectId, async (req, res) => {
  try {
    const removed = await Student.findByIdAndDelete(req.params.id);
    if (!removed) {
      return res.status(404).json({ error: "Student not found" });
    }
    return res.status(200).json({ message: "Student deleted" });
  } catch (err) {
    return sendDatabaseError(res, err);
  }
});

async function bootstrap() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Student REST API running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Startup failed:", err.message);
    process.exit(1);
  }
}

bootstrap();
