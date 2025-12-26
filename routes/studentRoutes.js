const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Registration Route
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const newStudent = new Student({ name, email, password });
        await newStudent.save();
        res.status(201).json({ message: "Student registered successfully!" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Login Route
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const student = await Student.findOne({ email, password });
        if (student) {
            res.json({ message: "Login Successful", student });
        } else {
            res.status(401).json({ message: "Invalid Email or Password" });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;