const User = require('../models/User');
const { AppError } = require('../utils/errorHandler');

class UserService {
  // Register new user
  async register(userData) {
    const { email } = userData;
    
    console.log('Attempting to register user with email:', email);
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('User already exists with email:', email);
      throw new AppError('User with this email already exists', 400);
    }
    
    console.log('Creating new user...');
    const user = await User.create(userData);
    console.log('User created successfully:', user._id);
    return user;
  }

  // Login user
  async login(email, password) {
    console.log('Login attempt for email:', email);
    
    // Find user with password
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      console.log('User not found:', email);
      throw new AppError('Invalid email or password', 401);
    }
    
    // Check if user is active
    if (user.status === 'inactive') {
      console.log('User account inactive:', email);
      throw new AppError('User account is inactive', 401);
    }
    
    // Compare password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      console.log('Invalid password for user:', email);
      throw new AppError('Invalid email or password', 401);
    }
    
    console.log('Login successful for user:', email);
    return user;
  }

  // Get all users (admin only)
  async getAllUsers(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    
    const users = await User.find({ status: 'active' })
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await User.countDocuments({ status: 'active' });
    
    return {
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  // Get user by ID
  async getUserById(id) {
    const user = await User.findById(id).select('-password');
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return user;
  }

  // Update user
  async updateUser(id, updateData) {
    // Remove password from update data if present
    delete updateData.password;
    
    // Check if email is being updated and already exists
    if (updateData.email) {
      const existingUser = await User.findOne({ 
        email: updateData.email, 
        _id: { $ne: id } 
      });
      if (existingUser) {
        throw new AppError('Email already in use', 400);
      }
    }
    
    const user = await User.findByIdAndUpdate(
      id, 
      updateData, 
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!user) {
      throw new AppError('User not found', 404);
    }
    
    return user;
  }

  // Deactivate user (soft delete)
  async deactivateUser(id) {
    const user = await User.findByIdAndUpdate(
      id,
      { status: 'inactive' },
      { new: true }
    ).select('-password');
    
    if (!user) {
      throw new AppError('User not found', 404);
    }
    
    return user;
  }

  // Get user statistics
  async getUserStats() {
    const stats = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ status: 'active' });
    
    return {
      total: totalUsers,
      active: activeUsers,
      inactive: totalUsers - activeUsers,
      byRole: stats.reduce((acc, stat) => {
        acc[stat._id] = stat.count;
        return acc;
      }, {})
    };
  }
}

module.exports = new UserService();
