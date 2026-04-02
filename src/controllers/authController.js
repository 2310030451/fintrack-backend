const userService = require('../services/userService');
const { generateToken } = require('../utils/jwt');

// Register user
const register = async (req, res, next) => {
  try {
    console.log('Register request body:', req.body);
    const user = await userService.register(req.body);
    
    console.log('User created:', user);
    const token = generateToken({ id: user._id });
    console.log('Token generated successfully');
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user,
        token
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    next(error);
  }
};

// Login user
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    const user = await userService.login(email, password);
    
    const token = generateToken({ id: user._id });
    
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user,
        token
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get current user profile
const getProfile = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: {
        user: req.user
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getProfile,
};
