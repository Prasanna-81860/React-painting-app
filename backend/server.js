const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// MongoDB Connection
const dbURL = 'mongodb://localhost:27017/studentsDB'; // Replace with your MongoDB URI
mongoose.connect(dbURL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB connected successfully!'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Define Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  grade: String,
});

const Student = mongoose.model('Student', studentSchema);

// POST Endpoint
app.post('/students', async (req, res) => {
  const { name, age, grade } = req.body;

  try {
    const newStudent = new Student({ name, age, grade });
    await newStudent.save();
    res.status(201).json({ message: 'Student added successfully!', student: newStudent });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add student', details: error.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
