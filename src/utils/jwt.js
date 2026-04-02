const jwt = require('jsonwebtoken');

// Hardcode JWT secret to avoid any config issues
const JWT_SECRET = 'fintrack-super-secret-jwt-key-production-ready';

const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '7d',
  });
};

const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

module.exports = {
  generateToken,
  verifyToken,
};
