// // In controllers/userController.js
// const User = require('../models/userModel');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');

// // @desc    Register a new user
// // @route   POST /api/users/register
// // @access  Public
// const registerUser = async (req, res) => {
//   // 1. Get the name, email, and password from the request body
//   const { name, email, password } = req.body;
// }
//   const loginUser = async (req, res) => {
//   // 1. Get the name, email, and password from the request body
//   const { email, password } = req.body; 
//   }
  
//   // 2. Check if a user with this email already exists
//   const userExists = await User.findOne({ email });

//   if (userExists) {
//     res.status(400); // Bad Request
//     throw new Error('User already exists');
//   }

//   // 3. If user doesn't exist, create a new user in the database
//   // The password will be automatically hashed by the code we put in userModel.js
//   const user = await User.create({
//     name,
//     email,
//     password,
//   });

//   // 4. If user was created successfully, send back a success response
//   if (user) {
//     res.status(201).json({ // 201 means "Created"
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//     });
//   } else {
//     res.status(400);
//     throw new Error('Invalid user data');
//   };

// module.exports = {
//   registerUser,
//   loginUser,
// };


const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// A helper function to generate a JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // The token will expire in 30 days
  });
};

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Please add all fields');
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    // Create user (password is automatically hashed by the 'pre-save' hook in the model)
    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    res.status(res.statusCode || 500).send(error.message);
  }
};

// @desc    Authenticate a user & get token
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find the user by email in the database
    const user = await User.findOne({ email });

    // Check if user exists and if the password matches the hashed password
    if (user && (await bcrypt.compare(password, user.password))) {
      res.status(200).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401); // Unauthorized
      throw new Error('Invalid email or password');
    }
  } catch (error) {
    res.status(res.statusCode || 500).send(error.message);
  }
};

// Make sure to export both functions
module.exports = {
  registerUser,
  loginUser,
};