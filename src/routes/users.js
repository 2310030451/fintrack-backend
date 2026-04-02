const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');
const { userUpdateSchema, validate } = require('../middleware/validation');

// All routes require authentication and admin role
router.use(authenticate);
router.use(authorize('ADMIN'));

// User management routes
router.get('/', userController.getUsers);
router.get('/stats', userController.getUserStats);
router.get('/:id', userController.getUser);
router.put('/:id', validate(userUpdateSchema), userController.updateUser);
router.patch('/:id/deactivate', userController.deactivateUser);

module.exports = router;
