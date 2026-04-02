const swaggerUi = require('swagger-ui-express');
const specs = require('../config/swagger');

const swaggerOptions = {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'FinTrack API Documentation'
};

module.exports = {
  swaggerUi,
  specs,
  swaggerOptions
};
