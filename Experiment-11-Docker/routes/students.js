import express from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = express.Router();

function handleApiError(res, err) {
  if (err.name === "ValidationError" || err.code === 11000) {
    return res.status(400).json({ error: err.message });
  }
  return res.status(500).json({ error: "Internal server error" });
}

function validateStudentId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }
  return next();
}

router.post("/", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json(student);
  } catch (err) {
    return handleApiError(res, err);
  }
});

router.get("/", async (req, res) => {
  try {
    const list = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(list);
  } catch (err) {
    return handleApiError(res, err);
  }
});

router.put("/:id", validateStudentId, async (req, res) => {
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
    return handleApiError(res, err);
  }
});

router.delete("/:id", validateStudentId, async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    return res.status(200).json({ message: "Student deleted" });
  } catch (err) {
    return handleApiError(res, err);
  }
});

export default router;
