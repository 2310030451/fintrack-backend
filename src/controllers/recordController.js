const recordService = require('../services/recordService');

// Create record
const createRecord = async (req, res, next) => {
  try {
    const record = await recordService.createRecord(req.body, req.user._id);
    
    res.status(201).json({
      success: true,
      message: 'Record created successfully',
      data: {
        record
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get records
const getRecords = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    // Build filters
    const filters = {
      startDate: req.query.startDate,
      endDate: req.query.endDate,
      type: req.query.type,
      category: req.query.category,
      createdBy: req.query.createdBy,
      minAmount: req.query.minAmount ? parseFloat(req.query.minAmount) : undefined,
      maxAmount: req.query.maxAmount ? parseFloat(req.query.maxAmount) : undefined
    };

    // Non-admin users can only see their own records
    if (req.user.role !== 'ADMIN') {
      filters.createdBy = req.user._id;
    }

    const result = await recordService.getRecords(filters, page, limit);
    
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

// Get record by ID
const getRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const record = await recordService.getRecordById(id);
    
    // Check permissions: Non-admin users can only view their own records
    if (req.user.role !== 'ADMIN' && record.createdBy._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to view this record'
      });
    }
    
    res.status(200).json({
      success: true,
      data: {
        record
      }
    });
  } catch (error) {
    next(error);
  }
};

// Update record
const updateRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const record = await recordService.updateRecord(
      id, 
      req.body, 
      req.user._id, 
      req.user.role
    );
    
    res.status(200).json({
      success: true,
      message: 'Record updated successfully',
      data: {
        record
      }
    });
  } catch (error) {
    next(error);
  }
};

// Delete record
const deleteRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const result = await recordService.deleteRecord(
      id, 
      req.user._id, 
      req.user.role
    );
    
    res.status(200).json({
      success: true,
      message: result.message
    });
  } catch (error) {
    next(error);
  }
};

// Get record statistics
const getRecordStats = async (req, res, next) => {
  try {
    const stats = await recordService.getRecordStats(
      req.user._id, 
      req.user.role
    );
    
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRecord,
  getRecords,
  getRecord,
  updateRecord,
  deleteRecord,
  getRecordStats,
};
