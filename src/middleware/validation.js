const Joi = require('joi');
const { AppError } = require('../utils/errorHandler');

// User validation schemas
const userRegistrationSchema = Joi.object({
  name: Joi.string().trim().max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('ADMIN', 'ANALYST', 'VIEWER').optional()
});

const userLoginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const userUpdateSchema = Joi.object({
  name: Joi.string().trim().max(50).optional(),
  email: Joi.string().email().optional(),
  role: Joi.string().valid('ADMIN', 'ANALYST', 'VIEWER').optional(),
  status: Joi.string().valid('active', 'inactive').optional()
}).min(1);

// Record validation schemas
const recordCreateSchema = Joi.object({
  amount: Joi.number().positive().required(),
  type: Joi.string().valid('income', 'expense').required(),
  category: Joi.string().trim().max(50).required(),
  date: Joi.date().optional(),
  notes: Joi.string().trim().max(500).optional()
});

const recordUpdateSchema = Joi.object({
  amount: Joi.number().positive().optional(),
  type: Joi.string().valid('income', 'expense').optional(),
  category: Joi.string().trim().max(50).optional(),
  date: Joi.date().optional(),
  notes: Joi.string().trim().max(500).optional()
}).min(1);

// Generic validation middleware
const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error } = schema.validate(req[property]);
    
    if (error) {
      const message = error.details.map(detail => detail.message).join(', ');
      return next(new AppError(message, 400));
    }
    
    next();
  };
};

module.exports = {
  userRegistrationSchema,
  userLoginSchema,
  userUpdateSchema,
  recordCreateSchema,
  recordUpdateSchema,
  validate,
};
