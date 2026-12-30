import express from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = express.Router();

function sendApiError(res, err) {
  if (err.name === "ValidationError" || err.code === 11000) {
    return res.status(400).json({ error: err.message });
  }
  return res.status(500).json({ error: "Internal server error" });
}

function validateObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }
  return next();
}

router.get("/", async (req, res) => {
  try {
    const records = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(records);
  } catch (err) {
    return sendApiError(res, err);
  }
});

router.post("/", async (req, res) => {
  try {
    const created = await Student.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return sendApiError(res, err);
  }
});

router.put("/:id", validateObjectId, async (req, res) => {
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
    return sendApiError(res, err);
  }
});

router.delete("/:id", validateObjectId, async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    return res.status(200).json({ message: "Student deleted" });
  } catch (err) {
    return sendApiError(res, err);
  }
});

export default router;
