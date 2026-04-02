const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Record = require('../models/Record');
const connectDB = require('../config/database');

// Sample data for seeding
const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@fintrack.com',
    password: 'admin123',
    role: 'ADMIN',
    status: 'active'
  },
  {
    name: 'Analyst User',
    email: 'analyst@fintrack.com',
    password: 'analyst123',
    role: 'ANALYST',
    status: 'active'
  },
  {
    name: 'Viewer User',
    email: 'viewer@fintrack.com',
    password: 'viewer123',
    role: 'VIEWER',
    status: 'active'
  }
];

const sampleRecords = [
  // Income records
  {
    amount: 5000,
    type: 'income',
    category: 'Salary',
    date: new Date('2024-01-01'),
    notes: 'Monthly salary'
  },
  {
    amount: 1500,
    type: 'income',
    category: 'Freelance',
    date: new Date('2024-01-15'),
    notes: 'Freelance project payment'
  },
  {
    amount: 200,
    type: 'income',
    category: 'Investment',
    date: new Date('2024-01-20'),
    notes: 'Dividend payment'
  },
  {
    amount: 800,
    type: 'income',
    category: 'Bonus',
    date: new Date('2024-01-25'),
    notes: 'Performance bonus'
  },
  
  // Expense records
  {
    amount: 1200,
    type: 'expense',
    category: 'Rent',
    date: new Date('2024-01-05'),
    notes: 'Monthly rent payment'
  },
  {
    amount: 300,
    type: 'expense',
    category: 'Food',
    date: new Date('2024-01-08'),
    notes: 'Grocery shopping'
  },
  {
    amount: 150,
    type: 'expense',
    category: 'Transportation',
    date: new Date('2024-01-10'),
    notes: 'Gas and parking'
  },
  {
    amount: 200,
    type: 'expense',
    category: 'Utilities',
    date: new Date('2024-01-12'),
    notes: 'Electricity and water bill'
  },
  {
    amount: 100,
    type: 'expense',
    category: 'Entertainment',
    date: new Date('2024-01-18'),
    notes: 'Movie and dinner'
  },
  {
    amount: 250,
    type: 'expense',
    category: 'Healthcare',
    date: new Date('2024-01-22'),
    notes: 'Doctor visit'
  },
  {
    amount: 180,
    type: 'expense',
    category: 'Food',
    date: new Date('2024-01-25'),
    notes: 'Restaurant'
  },
  {
    amount: 500,
    type: 'expense',
    category: 'Shopping',
    date: new Date('2024-01-28'),
    notes: 'Clothing and accessories'
  },
  
  // February records
  {
    amount: 5000,
    type: 'income',
    category: 'Salary',
    date: new Date('2024-02-01'),
    notes: 'Monthly salary'
  },
  {
    amount: 1200,
    type: 'expense',
    category: 'Rent',
    date: new Date('2024-02-05'),
    notes: 'Monthly rent payment'
  },
  {
    amount: 350,
    type: 'expense',
    category: 'Food',
    date: new Date('2024-02-08'),
    notes: 'Grocery shopping'
  },
  {
    amount: 1200,
    type: 'income',
    category: 'Freelance',
    date: new Date('2024-02-15'),
    notes: 'Freelance project payment'
  },
  {
    amount: 180,
    type: 'expense',
    category: 'Transportation',
    date: new Date('2024-02-10'),
    notes: 'Gas and parking'
  },
  
  // March records
  {
    amount: 5200,
    type: 'income',
    category: 'Salary',
    date: new Date('2024-03-01'),
    notes: 'Monthly salary with raise'
  },
  {
    amount: 1200,
    type: 'expense',
    category: 'Rent',
    date: new Date('2024-03-05'),
    notes: 'Monthly rent payment'
  },
  {
    amount: 400,
    type: 'expense',
    category: 'Food',
    date: new Date('2024-03-08'),
    notes: 'Grocery shopping'
  },
  {
    amount: 300,
    type: 'expense',
    category: 'Vacation',
    date: new Date('2024-03-20'),
    notes: 'Weekend trip expenses'
  }
];

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Connect to database
    await connectDB();
    
    // Clear existing data
    await User.deleteMany({});
    await Record.deleteMany({});
    console.log('🗑️  Cleared existing data');
    
    // Create users
    const createdUsers = [];
    for (const userData of sampleUsers) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
      console.log(`👤 Created user: ${user.name} (${user.email})`);
    }
    
    // Create records distributed among users
    let recordIndex = 0;
    for (const recordData of sampleRecords) {
      const randomUser = createdUsers[Math.floor(Math.random() * createdUsers.length)];
      const record = new Record({
        ...recordData,
        createdBy: randomUser._id
      });
      await record.save();
      recordIndex++;
      console.log(`💰 Created record ${recordIndex}: ${recordData.type} - ${recordData.category}`);
    }
    
    console.log('\n✅ Database seeding completed successfully!');
    console.log('\n👤 Test Users Created:');
    console.log('┌─────────────────────────────────────────────────┐');
    console.log('│ Email                │ Role    │ Password        │');
    console.log('├─────────────────────────────────────────────────┤');
    console.log('│ admin@fintrack.com   │ ADMIN   │ admin123        │');
    console.log('│ analyst@fintrack.com │ ANALYST │ analyst123      │');
    console.log('│ viewer@fintrack.com  │ VIEWER  │ viewer123       │');
    console.log('└─────────────────────────────────────────────────┘');
    
    console.log(`\n📊 Created ${sampleRecords.length} sample financial records`);
    console.log('\n🚀 You can now test the API with these credentials!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeding function
seedDatabase();
