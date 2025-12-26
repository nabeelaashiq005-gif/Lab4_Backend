const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

app.use(express.json()); 
app.use(cors()); 

app.use('/api/students', studentRoutes);

// Sahi Connection String (Ismein @ aur password bilkul sahi hai)
const dbURI = "mongodb+srv://nabeelaashiq005_db_user:PhahPr3ILyBfBBvv@cluster0.95wjurc.mongodb.net/StudentDB?retryWrites=true&w=majority";

mongoose.connect(dbURI)
  .then(() => console.log("MongoDB Connected Successfully!"))
  .catch((err) => console.log("Database Connection Error: ", err));

app.get('/', (req, res) => {
    res.send("Server is running...");
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});