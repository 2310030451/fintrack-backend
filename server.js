const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

//const { config } = require('./src/config/config');
const config = require('./src/config/config');
const connectDB = require('./src/config/database');
const { errorHandler } = require('./src/utils/errorHandler');
const { requestLogger } = require('./src/middleware/logger');
const { swaggerUi, specs, swaggerOptions } = require('./src/middleware/swagger');

// Import routes
const apiRoutes = require('./src/routes');

// Connect to database
connectDB();

const app = express();

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors({
  origin: config.corsOrigin,
  credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use(requestLogger);

// API routes
app.use('/api/v1', apiRoutes);

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, swaggerOptions));

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Global error handler
app.use(errorHandler);

// Start server
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`Server running in ${config.nodeEnv} mode on port ${PORT}`);
  console.log(`API URL: http://localhost:${PORT}/api/v1`);
});
