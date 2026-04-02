const Record = require('../models/Record');
const { AppError } = require('../utils/errorHandler');

class RecordService {
  // Create new record
  async createRecord(recordData, userId) {
    const record = await Record.create({
      ...recordData,
      createdBy: userId
    });
    
    return await Record.findById(record._id).populate('createdBy', 'name email');
  }

  // Get records with filtering and pagination
  async getRecords(filters, page = 1, limit = 10) {
    const { 
      startDate, 
      endDate, 
      type, 
      category, 
      createdBy,
      minAmount,
      maxAmount 
    } = filters;

    // Build query
    const query = {};
    
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    
    if (type) query.type = type;
    if (category) query.category = category;
    if (createdBy) query.createdBy = createdBy;
    
    if (minAmount || maxAmount) {
      query.amount = {};
      if (minAmount) query.amount.$gte = minAmount;
      if (maxAmount) query.amount.$lte = maxAmount;
    }

    const skip = (page - 1) * limit;
    
    const records = await Record.find(query)
      .populate('createdBy', 'name email')
      .sort({ date: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Record.countDocuments(query);
    
    return {
      records,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  // Get record by ID
  async getRecordById(id) {
    const record = await Record.findById(id).populate('createdBy', 'name email');
    if (!record) {
      throw new AppError('Record not found', 404);
    }
    return record;
  }

  // Update record
  async updateRecord(id, updateData, userId, userRole) {
    const record = await Record.findById(id);
    if (!record) {
      throw new AppError('Record not found', 404);
    }

    // Check permissions: ADMIN can update any record, others can only update their own
    if (userRole !== 'ADMIN' && record.createdBy.toString() !== userId) {
      throw new AppError('Not authorized to update this record', 403);
    }

    const updatedRecord = await Record.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email');

    return updatedRecord;
  }

  // Delete record (soft delete)
  async deleteRecord(id, userId, userRole) {
    const record = await Record.findById(id);
    if (!record) {
      throw new AppError('Record not found', 404);
    }

    // Only ADMIN can delete records
    if (userRole !== 'ADMIN') {
      throw new AppError('Only admin can delete records', 403);
    }

    record.isDeleted = true;
    await record.save();

    return { message: 'Record deleted successfully' };
  }

  // Get records statistics
  async getRecordStats(userId, userRole) {
    // Build query based on user role
    const query = userRole === 'ADMIN' ? {} : { createdBy: userId };
    
    const stats = await Record.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          totalIncome: {
            $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] }
          },
          totalExpense: {
            $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] }
          },
          recordCount: { $sum: 1 },
          avgIncome: {
            $avg: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', null] }
          },
          avgExpense: {
            $avg: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', null] }
          }
        }
      }
    ]);

    const result = stats[0] || {
      totalIncome: 0,
      totalExpense: 0,
      recordCount: 0,
      avgIncome: 0,
      avgExpense: 0
    };

    result.netBalance = result.totalIncome - result.totalExpense;

    return result;
  }

  // Get category-wise totals
  async getCategoryStats(userId, userRole) {
    const query = userRole === 'ADMIN' ? {} : { createdBy: userId };
    
    const stats = await Record.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$category',
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 },
          income: {
            $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] }
          },
          expense: {
            $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] }
          }
        }
      },
      { $sort: { totalAmount: -1 } }
    ]);

    return stats;
  }

  // Get monthly trends
  async getMonthlyTrends(userId, userRole, months = 12) {
    const query = userRole === 'ADMIN' ? {} : { createdBy: userId };
    
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - months);
    
    const trends = await Record.aggregate([
      {
        $match: {
          ...query,
          date: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' }
          },
          income: {
            $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] }
          },
          expense: {
            $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    return trends.map(trend => ({
      month: `${trend._id.year}-${trend._id.month.toString().padStart(2, '0')}`,
      income: trend.income,
      expense: trend.expense,
      net: trend.income - trend.expense,
      count: trend.count
    }));
  }

  // Get recent records
  async getRecentRecords(userId, userRole, limit = 5) {
    const query = userRole === 'ADMIN' ? {} : { createdBy: userId };
    
    const records = await Record.find(query)
      .populate('createdBy', 'name email')
      .sort({ date: -1, createdAt: -1 })
      .limit(limit);

    return records;
  }
}

module.exports = new RecordService();
