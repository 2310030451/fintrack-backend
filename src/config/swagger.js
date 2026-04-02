const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'FinTrack Backend API',
      version: '1.0.0',
      description: 'Production-quality backend system for finance dashboard application',
      contact: {
        name: 'API Support',
        email: 'support@fintrack.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000/api/v1',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            role: { 
              type: 'string', 
              enum: ['ADMIN', 'ANALYST', 'VIEWER'] 
            },
            status: { 
              type: 'string', 
              enum: ['active', 'inactive'] 
            },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' }
          }
        },
        Record: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            amount: { type: 'number' },
            type: { 
              type: 'string', 
              enum: ['income', 'expense'] 
            },
            category: { type: 'string' },
            date: { type: 'string' },
            notes: { type: 'string' },
            createdBy: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' }
          }
        },
        AuthResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            message: { type: 'string' },
            data: {
              type: 'object',
              properties: {
                user: { $ref: '#/components/schemas/User' },
                token: { type: 'string' }
              }
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            error: { type: 'string' }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js', './src/controllers/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = specs;
