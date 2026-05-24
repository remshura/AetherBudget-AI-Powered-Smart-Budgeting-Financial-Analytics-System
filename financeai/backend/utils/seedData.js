require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');
const SavingsGoal = require('../models/SavingsGoal');

const connectDB = require('../config/db');

const categories = {
  expense: ['Housing', 'Food', 'Transportation', 'Entertainment', 'Shopping', 'Healthcare', 'Education', 'Utilities', 'Insurance', 'Subscriptions', 'Travel', 'Personal Care'],
  income: ['Salary', 'Freelance', 'Investments', 'Rental Income', 'Side Hustle', 'Gifts']
};

const descriptions = {
  Housing: ['Monthly Rent', 'Home Insurance', 'Property Tax', 'Maintenance'],
  Food: ['Grocery Store', 'Restaurant Dinner', 'Coffee Shop', 'Food Delivery', 'Lunch Out'],
  Transportation: ['Gas Station', 'Uber Ride', 'Parking Fee', 'Car Insurance', 'Metro Card'],
  Entertainment: ['Netflix Subscription', 'Movie Tickets', 'Concert', 'Video Game', 'Spotify'],
  Shopping: ['Amazon Order', 'Clothing Store', 'Electronics', 'Home Decor', 'Books'],
  Healthcare: ['Doctor Visit', 'Pharmacy', 'Gym Membership', 'Dental Checkup'],
  Education: ['Online Course', 'Books & Materials', 'Workshop Fee', 'Certification'],
  Utilities: ['Electric Bill', 'Water Bill', 'Internet Service', 'Phone Bill'],
  Insurance: ['Health Insurance', 'Car Insurance', 'Life Insurance'],
  Subscriptions: ['Cloud Storage', 'News Subscription', 'App Subscription'],
  Travel: ['Flight Tickets', 'Hotel Booking', 'Travel Insurance', 'Car Rental'],
  'Personal Care': ['Haircut', 'Skincare Products', 'Spa Treatment'],
  Salary: ['Monthly Salary', 'Bonus Payment', 'Commission'],
  Freelance: ['Client Project', 'Consulting Fee', 'Design Work'],
  Investments: ['Dividend Payment', 'Stock Sale', 'Interest Income'],
  'Rental Income': ['Property A Rent', 'Property B Rent'],
  'Side Hustle': ['Etsy Sale', 'Tutoring Session', 'Photography Gig'],
  Gifts: ['Birthday Gift', 'Holiday Bonus', 'Cash Gift']
};

const paymentMethods = ['cash', 'credit_card', 'debit_card', 'bank_transfer', 'paypal'];

function randomFloat(min, max) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(2));
}

function randomDate(monthsBack) {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth() - monthsBack, 1);
  return new Date(start.getTime() + Math.random() * (now.getTime() - start.getTime()));
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function seed() {
  try {
    await connectDB();
    console.log('Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Transaction.deleteMany({}),
      Budget.deleteMany({}),
      SavingsGoal.deleteMany({})
    ]);

    console.log('Creating demo user...');
    const user = await User.create({
      name: 'Alex Johnson',
      email: 'demo@financeai.com',
      password: 'demo123',
      currency: 'USD',
      onboardingComplete: true
    });

    console.log('Generating transactions...');
    const transactions = [];
    for (let i = 0; i < 200; i++) {
      const type = Math.random() > 0.3 ? 'expense' : 'income';
      const category = pickRandom(categories[type]);
      const desc = pickRandom(descriptions[category] || ['Transaction']);
      const amount = type === 'income'
        ? randomFloat(500, 8000)
        : randomFloat(5, 500);

      transactions.push({
        user: user._id,
        type,
        amount,
        category,
        description: desc,
        paymentMethod: pickRandom(paymentMethods),
        date: randomDate(12),
        isRecurring: Math.random() > 0.85,
        recurringInterval: Math.random() > 0.85 ? 'monthly' : null,
        tags: Math.random() > 0.7 ? ['essential'] : []
      });
    }
    await Transaction.insertMany(transactions);

    console.log('Creating budgets...');
    const budgetData = [
      { category: 'Food', limit: 600, color: '#f59e0b', icon: 'utensils' },
      { category: 'Transportation', limit: 300, color: '#3b82f6', icon: 'car' },
      { category: 'Entertainment', limit: 200, color: '#8b5cf6', icon: 'film' },
      { category: 'Shopping', limit: 400, color: '#ec4899', icon: 'shopping-bag' },
      { category: 'Healthcare', limit: 250, color: '#10b981', icon: 'heart' },
      { category: 'Utilities', limit: 350, color: '#6366f1', icon: 'zap' }
    ];
    await Budget.insertMany(budgetData.map(b => ({ ...b, user: user._id })));

    console.log('Creating savings goals...');
    const goalsData = [
      {
        name: 'Emergency Fund',
        targetAmount: 10000,
        currentAmount: 6500,
        icon: 'shield',
        color: '#10b981',
        milestones: [
          { percentage: 25, label: '$2,500 saved!', reached: true, reachedAt: new Date('2025-06-15') },
          { percentage: 50, label: 'Halfway there!', reached: true, reachedAt: new Date('2025-09-20') },
          { percentage: 75, label: 'Almost there!', reached: false },
          { percentage: 100, label: 'Goal reached!', reached: false }
        ]
      },
      {
        name: 'Vacation Fund',
        targetAmount: 5000,
        currentAmount: 2200,
        deadline: new Date('2026-12-01'),
        icon: 'plane',
        color: '#3b82f6',
        milestones: [
          { percentage: 25, label: 'Trip planning begins!', reached: true, reachedAt: new Date('2026-01-10') },
          { percentage: 50, label: 'Halfway funded!', reached: false },
          { percentage: 75, label: 'Almost booked!', reached: false },
          { percentage: 100, label: 'Bon voyage!', reached: false }
        ]
      },
      {
        name: 'New Laptop',
        targetAmount: 2500,
        currentAmount: 2500,
        icon: 'laptop',
        color: '#8b5cf6',
        isCompleted: true,
        completedAt: new Date('2026-03-15'),
        milestones: [
          { percentage: 25, label: 'Research phase', reached: true, reachedAt: new Date('2025-11-01') },
          { percentage: 50, label: 'Halfway!', reached: true, reachedAt: new Date('2026-01-05') },
          { percentage: 75, label: 'Almost there!', reached: true, reachedAt: new Date('2026-02-20') },
          { percentage: 100, label: 'Time to buy!', reached: true, reachedAt: new Date('2026-03-15') }
        ]
      }
    ];
    await SavingsGoal.insertMany(goalsData.map(g => ({ ...g, user: user._id })));

    console.log('\nSeed complete!');
    console.log('Login: demo@financeai.com / demo123');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
