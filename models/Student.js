const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    enrolledCourses: [{ type: String }] // Is line se extra bracket/text hata dein
});

module.exports = mongoose.model('Student', StudentSchema);