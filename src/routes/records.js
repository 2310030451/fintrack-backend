const express = require('express');
const router = express.Router();

const recordController = require('../controllers/recordController');
const { authenticate, authorize } = require('../middleware/auth');
const { 
  recordCreateSchema, 
  recordUpdateSchema, 
  validate 
} = require('../middleware/validation');

// All routes require authentication
router.use(authenticate);

// Create record (ANALYST and ADMIN only)
router.post('/', 
  authorize('ANALYST', 'ADMIN'), 
  validate(recordCreateSchema), 
  recordController.createRecord
);

// Get records (all authenticated users)
router.get('/', recordController.getRecords);

// Get record statistics (all authenticated users)
router.get('/stats', recordController.getRecordStats);

// Get single record
router.get('/:id', recordController.getRecord);

// Update record (ANALYST and ADMIN only)
router.put('/:id', 
  authorize('ANALYST', 'ADMIN'), 
  validate(recordUpdateSchema), 
  recordController.updateRecord
);

// Delete record (ADMIN only)
router.delete('/:id', 
  authorize('ADMIN'), 
  recordController.deleteRecord
);

module.exports = router;
