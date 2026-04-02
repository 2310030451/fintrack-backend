const recordService = require('../services/recordService');

// Get dashboard summary
const getSummary = async (req, res, next) => {
  try {
    const stats = await recordService.getRecordStats(
      req.user._id, 
      req.user.role
    );
    
    res.status(200).json({
      success: true,
      data: {
        totalIncome: stats.totalIncome,
        totalExpense: stats.totalExpense,
        netBalance: stats.netBalance,
        recordCount: stats.recordCount
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get category-wise totals
const getCategoryTotals = async (req, res, next) => {
  try {
    const categories = await recordService.getCategoryStats(
      req.user._id, 
      req.user.role
    );
    
    res.status(200).json({
      success: true,
      data: categories
    });
  } catch (error) {
    next(error);
  }
};

// Get monthly trends
const getMonthlyTrends = async (req, res, next) => {
  try {
    const months = parseInt(req.query.months) || 12;
    
    const trends = await recordService.getMonthlyTrends(
      req.user._id, 
      req.user.role, 
      months
    );
    
    res.status(200).json({
      success: true,
      data: trends
    });
  } catch (error) {
    next(error);
  }
};

// Get recent transactions
const getRecentTransactions = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    
    const records = await recordService.getRecentRecords(
      req.user._id, 
      req.user.role, 
      limit
    );
    
    res.status(200).json({
      success: true,
      data: records
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSummary,
  getCategoryTotals,
  getMonthlyTrends,
  getRecentTransactions,
};
