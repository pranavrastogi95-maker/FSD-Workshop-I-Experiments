import express from "express";
import dotenv from "dotenv";
import { connectDatabase } from "./config/db.js";
import studentRouter from "./routes/students.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/studentDB";

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Student API is running" });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/students", studentRouter);

async function startApplication() {
  try {
    await connectDatabase(MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`API running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Application startup failed:", err.message);
    process.exit(1);
  }
}

startApplication();
