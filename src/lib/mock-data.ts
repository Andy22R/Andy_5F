export const userProfile = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  memberSince: '2021-01-15',
  address: '123 Green Valley, Cooperville',
  phone: '555-123-4567',
};

export const savingsData = {
  currentBalance: 5230.5,
  history: [
    { month: 'Jan', savings: 4000 },
    { month: 'Feb', savings: 4200 },
    { month: 'Mar', savings: 4500 },
    { month: 'Apr', savings: 4650 },
    { month: 'May', savings: 5000 },
    { month: 'Jun', savings: 5230.5 },
  ],
};

export const loanData = {
  activeLoan: true,
  loanAmount: 10000,
  amountPaid: 2500,
  interestRate: '5%',
  nextPaymentDate: '2024-08-01',
  nextPaymentAmount: 500,
  repaymentSchedule: [
    { date: '2024-08-01', amount: 500, status: 'Upcoming' },
    { date: '2024-07-01', amount: 500, status: 'Paid' },
    { date: '2024-06-01', amount: 500, status: 'Paid' },
    { date: '2024-05-01', amount: 500, status: 'Paid' },
    { date: '2024-04-01', amount: 500, status: 'Paid' },
    { date: '2024-03-01', amount: 500, status: 'Paid' },
  ],
};

export const transactions = [
  { id: 'txn1', date: '2024-07-15', description: 'Monthly Savings Deposit', amount: 150, type: 'Credit' },
  { id: 'txn2', date: '2024-07-01', description: 'Loan Repayment', amount: -500, type: 'Debit' },
  { id: 'txn3', date: '2024-06-15', description: 'Monthly Savings Deposit', amount: 150, type: 'Credit' },
  { id: 'txn4', date: '2024-06-01', description: 'Loan Repayment', amount: -500, type: 'Debit' },
  { id: 'txn5', date: '2024-05-20', description: 'Dividend Payout', amount: 75.5, type: 'Credit' },
  { id: 'txn6', date: '2024-05-15', description: 'Monthly Savings Deposit', amount: 150, type: 'Credit' },
];

export const announcements = [
  {
    id: 'ann1',
    title: 'Annual General Meeting (AGM) 2024',
    date: '2024-08-15',
    content: 'Our Annual General Meeting will be held on August 15th, 2024. All members are invited to attend. More details to follow.',
  },
  {
    id: 'ann2',
    title: 'New Loan Product: Education Loan',
    date: '2024-07-20',
    content: 'We are excited to launch a new Education Loan product with competitive interest rates to support the educational pursuits of our members and their families.',
  },
  {
    id: 'ann3',
    title: 'System Maintenance Scheduled',
    date: '2024-07-10',
    content: 'The CoopConnect portal will be temporarily unavailable on July 12th from 2 AM to 4 AM for scheduled maintenance.',
  },
];
