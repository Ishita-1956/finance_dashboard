import { Transaction } from '@/types';

// Admin sees full corporate/business financial data
export const adminTransactions: Transaction[] = [
  // January 2025
  { id: 'a1', date: '2025-01-05', description: 'Client Payment - Acme Corp', amount: 12500, category: 'Salary', type: 'income' },
  { id: 'a2', date: '2025-01-07', description: 'Office Supplies Order', amount: 456.50, category: 'Shopping', type: 'expense' },
  { id: 'a3', date: '2025-01-10', description: 'Cloud Server (AWS)', amount: 289.00, category: 'Utilities', type: 'expense' },
  { id: 'a4', date: '2025-01-12', description: 'Business Travel - NYC', amount: 842.30, category: 'Transport', type: 'expense' },
  { id: 'a5', date: '2025-01-15', description: 'Freelance Dev Contract', amount: 3200, category: 'Freelance', type: 'income' },
  { id: 'a6', date: '2025-01-18', description: 'Team Software Licenses', amount: 529.99, category: 'Shopping', type: 'expense' },
  { id: 'a7', date: '2025-01-22', description: 'Client Lunch Meeting', amount: 185.98, category: 'Food', type: 'expense' },
  { id: 'a8', date: '2025-01-25', description: 'Marketing Campaign', amount: 1200.00, category: 'Entertainment', type: 'expense' },
  { id: 'a9', date: '2025-01-28', description: 'Equipment Purchase', amount: 2155.00, category: 'Shopping', type: 'expense' },

  // February 2025
  { id: 'a10', date: '2025-02-05', description: 'Client Payment - TechStart', amount: 15000, category: 'Salary', type: 'income' },
  { id: 'a11', date: '2025-02-06', description: 'Team Health Insurance', amount: 1200, category: 'Healthcare', type: 'expense' },
  { id: 'a12', date: '2025-02-09', description: 'Employee Training Program', amount: 899.99, category: 'Education', type: 'expense' },
  { id: 'a13', date: '2025-02-12', description: 'Office Catering', amount: 378.25, category: 'Food', type: 'expense' },
  { id: 'a14', date: '2025-02-14', description: 'Investment Returns - Q4', amount: 2800, category: 'Investment', type: 'income' },
  { id: 'a15', date: '2025-02-17', description: 'Internet & Phone', amount: 259.99, category: 'Utilities', type: 'expense' },
  { id: 'a16', date: '2025-02-20', description: 'Consulting Project - FinCo', amount: 4500, category: 'Freelance', type: 'income' },
  { id: 'a17', date: '2025-02-22', description: 'Team Building Event', amount: 632.00, category: 'Entertainment', type: 'expense' },
  { id: 'a18', date: '2025-02-25', description: 'Office Furniture', amount: 1815.50, category: 'Shopping', type: 'expense' },

  // March 2025
  { id: 'a19', date: '2025-03-05', description: 'Client Payment - GlobalFin', amount: 18000, category: 'Salary', type: 'income' },
  { id: 'a20', date: '2025-03-07', description: 'Stock Dividend', amount: 1520, category: 'Investment', type: 'income' },
  { id: 'a21', date: '2025-03-10', description: 'Company Dinner', amount: 445.75, category: 'Food', type: 'expense' },
  { id: 'a22', date: '2025-03-12', description: 'Datacenter Costs', amount: 395.00, category: 'Utilities', type: 'expense' },
  { id: 'a23', date: '2025-03-14', description: 'Flight - Client Meeting', amount: 738.50, category: 'Transport', type: 'expense' },
  { id: 'a24', date: '2025-03-17', description: 'Conference Tickets', amount: 599.99, category: 'Education', type: 'expense' },
  { id: 'a25', date: '2025-03-20', description: 'Ad Campaign Spend', amount: 2500.00, category: 'Entertainment', type: 'expense' },
  { id: 'a26', date: '2025-03-22', description: 'Clinic Checkups (Team)', amount: 834.50, category: 'Healthcare', type: 'expense' },
  { id: 'a27', date: '2025-03-25', description: 'Ride Services (Month)', amount: 360.00, category: 'Transport', type: 'expense' },
  { id: 'a28', date: '2025-03-28', description: 'Dev Contract - Phase 2', amount: 5500, category: 'Freelance', type: 'income' },

  // April 2025
  { id: 'a29', date: '2025-04-05', description: 'Client Payment - Nexus Inc', amount: 16500, category: 'Salary', type: 'income' },
  { id: 'a30', date: '2025-04-07', description: 'Bulk Food Order', amount: 562.30, category: 'Food', type: 'expense' },
  { id: 'a31', date: '2025-04-09', description: 'Cloud Infrastructure', amount: 342.00, category: 'Utilities', type: 'expense' },
  { id: 'a32', date: '2025-04-12', description: 'New Monitors x5', amount: 2499.99, category: 'Shopping', type: 'expense' },
  { id: 'a33', date: '2025-04-15', description: 'API Integration Project', amount: 3800, category: 'Freelance', type: 'income' },
  { id: 'a34', date: '2025-04-18', description: 'Client Entertainment', amount: 345.00, category: 'Entertainment', type: 'expense' },
  { id: 'a35', date: '2025-04-20', description: 'Company Gym Access', amount: 449.99, category: 'Healthcare', type: 'expense' },
  { id: 'a36', date: '2025-04-22', description: 'Webinar Platform Sub', amount: 135.97, category: 'Education', type: 'expense' },
  { id: 'a37', date: '2025-04-25', description: 'Company Car Lease', amount: 920.00, category: 'Transport', type: 'expense' },

  // May 2025
  { id: 'a38', date: '2025-05-05', description: 'Client Payment - DataFlow', amount: 19000, category: 'Salary', type: 'income' },
  { id: 'a39', date: '2025-05-08', description: 'Portfolio Returns', amount: 3450, category: 'Investment', type: 'income' },
  { id: 'a40', date: '2025-05-10', description: 'Team Lunch (Weekly)', amount: 289.40, category: 'Food', type: 'expense' },
  { id: 'a41', date: '2025-05-12', description: 'Power & Water Bill', amount: 178.00, category: 'Utilities', type: 'expense' },
  { id: 'a42', date: '2025-05-15', description: 'Pro Certification Course', amount: 459.99, category: 'Education', type: 'expense' },
  { id: 'a43', date: '2025-05-18', description: 'Corporate Retreat', amount: 3500.00, category: 'Entertainment', type: 'expense' },
  { id: 'a44', date: '2025-05-20', description: 'Server Equipment', amount: 1289.99, category: 'Shopping', type: 'expense' },
  { id: 'a45', date: '2025-05-23', description: 'Uber Business Account', amount: 251.20, category: 'Transport', type: 'expense' },
  { id: 'a46', date: '2025-05-26', description: 'Design Contract', amount: 2750, category: 'Freelance', type: 'income' },

  // June 2025
  { id: 'a47', date: '2025-06-05', description: 'Client Payment - VirtuTech', amount: 21000, category: 'Salary', type: 'income' },
  { id: 'a48', date: '2025-06-08', description: 'Catering Service', amount: 472.60, category: 'Food', type: 'expense' },
  { id: 'a49', date: '2025-06-10', description: 'SaaS Subscriptions', amount: 359.99, category: 'Utilities', type: 'expense' },
  { id: 'a50', date: '2025-06-13', description: 'Annual Physicals (Team)', amount: 1150.00, category: 'Healthcare', type: 'expense' },
  { id: 'a51', date: '2025-06-15', description: 'Fleet Fuel Costs', amount: 348.00, category: 'Transport', type: 'expense' },
  { id: 'a52', date: '2025-06-18', description: 'Office Renovation', amount: 4275.00, category: 'Shopping', type: 'expense' },
  { id: 'a53', date: '2025-06-20', description: 'Brand Video Production', amount: 1814.99, category: 'Entertainment', type: 'expense' },
  { id: 'a54', date: '2025-06-22', description: 'Security Audit Contract', amount: 4200, category: 'Freelance', type: 'income' },
  { id: 'a55', date: '2025-06-25', description: 'Bond Interest Payment', amount: 1280, category: 'Investment', type: 'income' },
];

// Viewer sees personal everyday financial data
export const viewerTransactions: Transaction[] = [
  // January 2025
  { id: 'v1', date: '2025-01-05', description: 'Monthly Salary', amount: 5200, category: 'Salary', type: 'income' },
  { id: 'v2', date: '2025-01-07', description: 'Grocery Store', amount: 86.50, category: 'Food', type: 'expense' },
  { id: 'v3', date: '2025-01-10', description: 'Electric Bill', amount: 62.00, category: 'Utilities', type: 'expense' },
  { id: 'v4', date: '2025-01-12', description: 'Uber Ride', amount: 18.30, category: 'Transport', type: 'expense' },
  { id: 'v5', date: '2025-01-15', description: 'Freelance Logo Design', amount: 350, category: 'Freelance', type: 'income' },
  { id: 'v6', date: '2025-01-18', description: 'Nike Running Shoes', amount: 129.99, category: 'Shopping', type: 'expense' },
  { id: 'v7', date: '2025-01-22', description: 'Netflix Subscription', amount: 15.99, category: 'Entertainment', type: 'expense' },
  { id: 'v8', date: '2025-01-25', description: 'Pizza Night', amount: 32.80, category: 'Food', type: 'expense' },

  // February 2025
  { id: 'v9', date: '2025-02-05', description: 'Monthly Salary', amount: 5200, category: 'Salary', type: 'income' },
  { id: 'v10', date: '2025-02-06', description: 'Dentist Visit', amount: 120, category: 'Healthcare', type: 'expense' },
  { id: 'v11', date: '2025-02-09', description: 'Udemy Course', amount: 14.99, category: 'Education', type: 'expense' },
  { id: 'v12', date: '2025-02-12', description: 'Weekly Groceries', amount: 98.25, category: 'Food', type: 'expense' },
  { id: 'v13', date: '2025-02-14', description: 'Valentine Dinner', amount: 85.00, category: 'Food', type: 'expense' },
  { id: 'v14', date: '2025-02-17', description: 'WiFi Bill', amount: 45.99, category: 'Utilities', type: 'expense' },
  { id: 'v15', date: '2025-02-20', description: 'Sold on eBay', amount: 175, category: 'Freelance', type: 'income' },
  { id: 'v16', date: '2025-02-22', description: 'Cinema Tickets', amount: 24.00, category: 'Entertainment', type: 'expense' },

  // March 2025
  { id: 'v17', date: '2025-03-05', description: 'Monthly Salary', amount: 5200, category: 'Salary', type: 'income' },
  { id: 'v18', date: '2025-03-07', description: 'Stock Dividend', amount: 85, category: 'Investment', type: 'income' },
  { id: 'v19', date: '2025-03-10', description: 'Grocery Run', amount: 72.75, category: 'Food', type: 'expense' },
  { id: 'v20', date: '2025-03-12', description: 'Gas Bill', amount: 48.00, category: 'Utilities', type: 'expense' },
  { id: 'v21', date: '2025-03-14', description: 'Bus Monthly Pass', amount: 65.00, category: 'Transport', type: 'expense' },
  { id: 'v22', date: '2025-03-17', description: 'Kindle Books', amount: 19.99, category: 'Education', type: 'expense' },
  { id: 'v23', date: '2025-03-20', description: 'Spotify Premium', amount: 11.99, category: 'Entertainment', type: 'expense' },
  { id: 'v24', date: '2025-03-25', description: 'Gas Station', amount: 42.00, category: 'Transport', type: 'expense' },

  // April 2025
  { id: 'v25', date: '2025-04-05', description: 'Monthly Salary', amount: 5400, category: 'Salary', type: 'income' },
  { id: 'v26', date: '2025-04-07', description: 'Supermarket', amount: 105.30, category: 'Food', type: 'expense' },
  { id: 'v27', date: '2025-04-09', description: 'Water Bill', amount: 28.00, category: 'Utilities', type: 'expense' },
  { id: 'v28', date: '2025-04-12', description: 'Amazon Order', amount: 67.99, category: 'Shopping', type: 'expense' },
  { id: 'v29', date: '2025-04-15', description: 'Tutoring Income', amount: 200, category: 'Freelance', type: 'income' },
  { id: 'v30', date: '2025-04-18', description: 'Cafe Brunch', amount: 22.00, category: 'Food', type: 'expense' },
  { id: 'v31', date: '2025-04-20', description: 'Gym Membership', amount: 39.99, category: 'Healthcare', type: 'expense' },
  { id: 'v32', date: '2025-04-22', description: 'YouTube Premium', amount: 13.99, category: 'Entertainment', type: 'expense' },

  // May 2025
  { id: 'v33', date: '2025-05-05', description: 'Monthly Salary', amount: 5400, category: 'Salary', type: 'income' },
  { id: 'v34', date: '2025-05-08', description: 'Savings Interest', amount: 42, category: 'Investment', type: 'income' },
  { id: 'v35', date: '2025-05-10', description: 'Grocery Haul', amount: 112.40, category: 'Food', type: 'expense' },
  { id: 'v36', date: '2025-05-12', description: 'Electricity', amount: 55.00, category: 'Utilities', type: 'expense' },
  { id: 'v37', date: '2025-05-15', description: 'Coursera Subscription', amount: 49.99, category: 'Education', type: 'expense' },
  { id: 'v38', date: '2025-05-18', description: 'Beach Day Trip', amount: 85.00, category: 'Entertainment', type: 'expense' },
  { id: 'v39', date: '2025-05-20', description: 'Zara T-Shirts', amount: 45.99, category: 'Shopping', type: 'expense' },
  { id: 'v40', date: '2025-05-23', description: 'Lyft Rides', amount: 31.20, category: 'Transport', type: 'expense' },

  // June 2025
  { id: 'v41', date: '2025-06-05', description: 'Monthly Salary', amount: 5400, category: 'Salary', type: 'income' },
  { id: 'v42', date: '2025-06-08', description: 'Grocery Store', amount: 92.60, category: 'Food', type: 'expense' },
  { id: 'v43', date: '2025-06-10', description: 'Phone Bill', amount: 38.99, category: 'Utilities', type: 'expense' },
  { id: 'v44', date: '2025-06-13', description: 'Annual Checkup', amount: 75.00, category: 'Healthcare', type: 'expense' },
  { id: 'v45', date: '2025-06-15', description: 'Parking Fees', amount: 25.00, category: 'Transport', type: 'expense' },
  { id: 'v46', date: '2025-06-18', description: 'Summer Outfit', amount: 135.00, category: 'Shopping', type: 'expense' },
  { id: 'v47', date: '2025-06-20', description: 'Disney+ Annual', amount: 79.99, category: 'Entertainment', type: 'expense' },
  { id: 'v48', date: '2025-06-22', description: 'Freelance Writing', amount: 300, category: 'Freelance', type: 'income' },
  { id: 'v49', date: '2025-06-25', description: 'Dividend Payment', amount: 55, category: 'Investment', type: 'income' },
];

// Default export for backwards compatibility
export const mockTransactions = adminTransactions;
