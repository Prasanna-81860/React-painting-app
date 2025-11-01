const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose'); // Import mongoose

const app = express();
const port = 5000;

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/userDB', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => console.error('Could not connect to MongoDB:', error));

// Define a schema and model for storing users
const userSchema = new mongoose.Schema({
  name: { type: String, required: true }
});

const User = mongoose.model('User', userSchema);

// Middleware
app.use(cors());
app.use(bodyParser.json());

// POST route to receive user data
app.post('/api/users', async (req, res) => {
  const { name } = req.body;
  if (name) {
    try {
      const user = new User({ name }); // Create a new user document
      await user.save(); // Save to the database
      res.status(200).json({ message: 'Name saved successfully', name });
    } catch (error) {
      res.status(500).json({ message: 'Error saving to database', error });
    }
  } else {
    res.status(400).json({ message: 'Name is required' });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
