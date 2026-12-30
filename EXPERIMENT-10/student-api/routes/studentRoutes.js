const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

// GET
router.get("/", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// POST
router.post("/", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
});

// PUT
router.put("/:id", async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

// DELETE
router.delete("/:id", async (req, res) => {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student deleted successfully" });
});

module.exports = router;