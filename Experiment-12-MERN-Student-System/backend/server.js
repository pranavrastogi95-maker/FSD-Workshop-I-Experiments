import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDatabase } from "./config/db.js";
import studentRouter from "./routes/students.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/studentDB";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("Student Management System API is running");
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/students", studentRouter);

async function bootstrap() {
  try {
    await connectDatabase(MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`SMS API running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start SMS API:", err.message);
    process.exit(1);
  }
}

bootstrap();
