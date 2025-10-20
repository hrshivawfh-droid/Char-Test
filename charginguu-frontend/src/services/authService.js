// In src/services/authService.js
import axios from 'axios';

const API_URL = 'http://localhost:3000/api/users/';

// Register user
const register = async (userData) => {
  const response = await axios.post(API_URL + 'register', userData);

  if (response.data) {
    // Store the user (including the token) in localStorage
    localStorage.setItem('user', JSON.stringify(response.data));
  }

  return response.data;
};

// Login user - ADD THIS FUNCTION
const login = async (userData) => {
  const response = await axios.post(API_URL + 'login', userData);

  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }

  return response.data;
};

const authService = {
  register,
  login,
};

export default authService;