const express = require("express");
const Student = require("../models/Student");

const router = express.Router();

// GET - All Students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({
      message: "Could not fetch students"
    });
  }
});

// POST - Add Student
router.post("/", async (req, res) => {
  try {
    const { rollNo, name, age, branch } = req.body;

    if (!rollNo || !name || age === undefined || !branch) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const student = await Student.create({
      rollNo,
      name,
      age: Number(age),
      branch
    });

    res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Roll number already exists"
      });
    }

    res.status(500).json({
      message: "Could not add student"
    });
  }
});

// DELETE - Student
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(
      req.params.id
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json({
      message: "Student deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid student ID"
    });
  }
});

module.exports = router;