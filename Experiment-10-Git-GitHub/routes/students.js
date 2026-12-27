import express from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = express.Router();

function sendErrorResponse(res, error) {
  if (error.name === "ValidationError" || error.code === 11000) {
    return res.status(400).json({ error: error.message });
  }
  return res.status(500).json({ error: "Internal server error" });
}

function requireValidObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }
  return next();
}

router.post("/", async (req, res) => {
  try {
    const createdStudent = await Student.create(req.body);
    return res.status(201).json(createdStudent);
  } catch (err) {
    return sendErrorResponse(res, err);
  }
});

router.get("/", async (req, res) => {
  try {
    const studentList = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(studentList);
  } catch (err) {
    return sendErrorResponse(res, err);
  }
});

router.put("/:id", requireValidObjectId, async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true
    });
    if (!updatedStudent) {
      return res.status(404).json({ error: "Student not found" });
    }
    return res.status(200).json(updatedStudent);
  } catch (err) {
    return sendErrorResponse(res, err);
  }
});

router.delete("/:id", requireValidObjectId, async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) {
      return res.status(404).json({ error: "Student not found" });
    }
    return res.status(200).json({ message: "Student deleted" });
  } catch (err) {
    return sendErrorResponse(res, err);
  }
});

export default router;
