const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); // <--- NEW: Import the connection logic

// Load environment variables
dotenv.config();

// Connect to Database
connectDB(); // <--- NEW: actually connect to MongoDB

// Initialize the app
const app = express();

// Middleware (Allows us to send JSON data)
app.use(express.json());
app.use(cors());

// A simple test route
app.get('/', (req, res) => {
  res.send('தமிழ் மன்றம் சேவையகம் இயங்குகிறது! (Tamil Club Server is Running!)');
});

// Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});