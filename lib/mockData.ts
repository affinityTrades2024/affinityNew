export type UserRole = 'user' | 'admin';
export type AccountStatus = 'pending' | 'active' | 'suspended';
export type TransactionType = 'deposit' | 'withdrawal' | 'interest';
export type TransactionStatus = 'pending' | 'approved' | 'rejected';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface Account {
  id: string;
  userId: string;
  principalBalance: number;
  currentBalance: number;
  interestRate: number;
  status: AccountStatus;
  createdAt: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  type: TransactionType;
  amount: number;
  status: TransactionStatus;
  approvedBy?: string;
  createdAt: string;
  approvedAt?: string;
}

export interface InterestLog {
  id: string;
  accountId: string;
  dailyRate: number;
  interestAmount: number;
  creditedAt: string;
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'john.doe@example.com',
    role: 'user',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    email: 'jane.smith@example.com',
    role: 'user',
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: '3',
    email: 'admin@affinity.com',
    role: 'admin',
    createdAt: '2024-01-01T10:00:00Z',
  },
];

// Mock Accounts
export const mockAccounts: Account[] = [
  {
    id: 'acc-1',
    userId: '1',
    principalBalance: 10000,
    currentBalance: 12350.50,
    interestRate: 3.0,
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'acc-2',
    userId: '1',
    principalBalance: 5000,
    currentBalance: 6150.25,
    interestRate: 3.0,
    status: 'active',
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'acc-3',
    userId: '2',
    principalBalance: 25000,
    currentBalance: 30875.75,
    interestRate: 3.0,
    status: 'active',
    createdAt: '2024-02-01T10:00:00Z',
  },
];

// Mock Transactions
export const mockTransactions: Transaction[] = [
  {
    id: 'txn-1',
    accountId: 'acc-1',
    type: 'deposit',
    amount: 10000,
    status: 'approved',
    approvedBy: 'admin@affinity.com',
    createdAt: '2024-01-15T10:00:00Z',
    approvedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: 'txn-2',
    accountId: 'acc-1',
    type: 'interest',
    amount: 10.00,
    status: 'approved',
    createdAt: '2024-01-16T00:00:00Z',
    approvedAt: '2024-01-16T00:00:00Z',
  },
  {
    id: 'txn-3',
    accountId: 'acc-1',
    type: 'deposit',
    amount: 5000,
    status: 'pending',
    createdAt: '2024-01-20T10:00:00Z',
  },
  {
    id: 'txn-4',
    accountId: 'acc-1',
    type: 'withdrawal',
    amount: 2000,
    status: 'pending',
    createdAt: '2024-01-25T10:00:00Z',
  },
  {
    id: 'txn-5',
    accountId: 'acc-2',
    type: 'deposit',
    amount: 5000,
    status: 'approved',
    approvedBy: 'admin@affinity.com',
    createdAt: '2024-02-01T10:00:00Z',
    approvedAt: '2024-02-01T10:15:00Z',
  },
  {
    id: 'txn-6',
    accountId: 'acc-3',
    type: 'deposit',
    amount: 25000,
    status: 'approved',
    approvedBy: 'admin@affinity.com',
    createdAt: '2024-02-01T10:00:00Z',
    approvedAt: '2024-02-01T10:20:00Z',
  },
];

// Mock Interest Logs
export const mockInterestLogs: InterestLog[] = [
  {
    id: 'int-1',
    accountId: 'acc-1',
    dailyRate: 0.1,
    interestAmount: 10.00,
    creditedAt: '2024-01-16T00:00:00Z',
  },
  {
    id: 'int-2',
    accountId: 'acc-1',
    dailyRate: 0.1,
    interestAmount: 10.10,
    creditedAt: '2024-01-17T00:00:00Z',
  },
  {
    id: 'int-3',
    accountId: 'acc-1',
    dailyRate: 0.1,
    interestAmount: 10.20,
    creditedAt: '2024-01-18T00:00:00Z',
  },
];

// Helper functions
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

