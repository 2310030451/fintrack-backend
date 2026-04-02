const mongoose = require('mongoose');
const config = require('./config');

const connectDB = async () => {
  try {
    console.log('Attempting to connect to MongoDB...');
    console.log('MongoDB URI:', config.mongodbUri);
    
    // Remove deprecated options and use simpler connection
    const conn = await mongoose.connect(config.mongodbUri);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log('Database:', conn.connection.name);
  } catch (error) {
    console.error('Database connection error:', error.message);
    // Don't exit, let the server run without DB for now
    console.log('Server will continue running without database connection...');
  }
};

module.exports = connectDB;
