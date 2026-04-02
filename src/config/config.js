require('dotenv').config();

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: 'fintrack-super-secret-jwt-key-production-ready',
  jwtExpire: process.env.JWT_EXPIRE || '7d',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  mongodbUri: 'mongodb+srv://2310030451:2310030451@cluster0.m2vgn.mongodb.net/fintrack?retryWrites=true&w=majority',
};

console.log('Config loaded:', {
  port: config.port,
  nodeEnv: config.nodeEnv,
  hasJwtSecret: !!config.jwtSecret,
  corsOrigin: config.corsOrigin,
  hasMongoUri: !!config.mongodbUri,
  mongoUri: config.mongodbUri
});

module.exports = config;
