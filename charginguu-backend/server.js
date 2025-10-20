// // Import required packages
// const express = require('express');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db'); // Import the DB connection function
// const userRoutes = require('./routes/userRoutes'); // Import the user routes


// // --- ADD THIS LINE FOR TESTING ---
// console.log('My MONGO_URI is:', process.env.MONGO_URI);
// // ---------------------------------

// // Load environment variables from .env file
// dotenv.config();
// connectDB();

// // Initialize the express app
// const app = express();

// // This middleware allows us to parse JSON data from requests
// app.use(`express.json()`);
// // Define the port
// // Use the port from .env file, or default to 5000
// const PORT = process.env.PORT || 5000;

// // A simple test route to check if the server is working
// app.get('/', (req, res) => {
//   res.send('Charginguu API is running... This is Shiva here');
// });

// // Start the server
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });


const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes'); // Import the user routes
const cors = require('cors');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// This middleware allows us to parse JSON data from requests
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.send('Charginguu API is running... Shiva is here for you');
});

// Tell the app to use our user routes
app.use('/api/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});