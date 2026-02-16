'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Navigation from '@/components/Navigation';
import {
  mockAccounts,
  mockTransactions,
  mockInterestLogs,
  formatCurrency,
} from '@/lib/mockData';
import {
  DollarSign,
  TrendingUp,
  Calendar,
  Wallet,
  ArrowUpCircle,
  ArrowDownCircle,
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) return null;

  const userAccounts = mockAccounts.filter((acc) => acc.userId === user.id);
  const userTransactions = mockTransactions.filter((txn) =>
    userAccounts.some((acc) => acc.id === txn.accountId)
  );

  const totalDeposited = userAccounts.reduce(
    (sum, acc) => sum + acc.principalBalance,
    0
  );
  const totalBalance = userAccounts.reduce(
    (sum, acc) => sum + acc.currentBalance,
    0
  );
  const totalInterest = totalBalance - totalDeposited;
  const todayInterest = mockInterestLogs
    .filter((log) => userAccounts.some((acc) => acc.id === log.accountId))
    .slice(-1)[0]?.interestAmount || 0;
  const pendingWithdrawals = userTransactions
    .filter((txn) => txn.type === 'withdrawal' && txn.status === 'pending')
    .reduce((sum, txn) => sum + txn.amount, 0);

  // Generate chart data (last 30 days)
  const chartData = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    const baseBalance = totalDeposited;
    const growth = (baseBalance * 0.001 * (i + 1)); // 0.1% daily
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      balance: baseBalance + growth,
    };
  });

  const stats = [
    {
      name: 'Total Deposited',
      value: formatCurrency(totalDeposited),
      icon: DollarSign,
      change: '+12.5%',
      changeType: 'positive',
    },
    {
      name: 'Total Interest',
      value: formatCurrency(totalInterest),
      icon: TrendingUp,
      change: '+3.0%',
      changeType: 'positive',
    },
    {
      name: "Today's Interest",
      value: formatCurrency(todayInterest),
      icon: Calendar,
      change: 'Daily',
      changeType: 'neutral',
    },
    {
      name: 'Available Balance',
      value: formatCurrency(totalBalance),
      icon: Wallet,
      change: formatCurrency(pendingWithdrawals),
      changeType: 'pending',
    },
  ];

  const recentTransactions = userTransactions.slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Dashboard
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Overview of your investment accounts
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.name}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.name}
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-gray-900 dark:text-gray-100">
                      {stat.value}
                    </p>
                    {stat.changeType === 'pending' && (
                      <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">
                        Pending: {stat.change}
                      </p>
                    )}
                    {stat.changeType !== 'pending' && (
                      <p
                        className={`mt-1 text-xs ${
                          stat.changeType === 'positive'
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-gray-600 dark:text-gray-400'
                        }`}
                      >
                        {stat.change}
                      </p>
                    )}
                  </div>
                  <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg">
                    <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Growth Chart */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Account Growth
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-700" />
                <XAxis
                  dataKey="date"
                  className="text-gray-600 dark:text-gray-400"
                />
                <YAxis className="text-gray-600 dark:text-gray-400" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  dot={{ fill: '#0ea5e9', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Recent Transactions
            </h2>
            <div className="space-y-4">
              {recentTransactions.map((txn) => {
                const isDeposit = txn.type === 'deposit';
                const isInterest = txn.type === 'interest';
                const Icon = isDeposit
                  ? ArrowUpCircle
                  : isInterest
                  ? TrendingUp
                  : ArrowDownCircle;
                return (
                  <div
                    key={txn.id}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <Icon
                        className={`w-5 h-5 ${
                          isDeposit || isInterest
                            ? 'text-green-500'
                            : 'text-red-500'
                        }`}
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 capitalize">
                          {txn.type}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(txn.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-sm font-semibold ${
                          isDeposit || isInterest
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {isDeposit || isInterest ? '+' : '-'}
                        {formatCurrency(txn.amount)}
                      </p>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          txn.status === 'approved'
                            ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                            : txn.status === 'pending'
                            ? 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200'
                            : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                        }`}
                      >
                        {txn.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => router.push('/transactions')}
              className="mt-4 w-full text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
            >
              View all transactions →
            </button>
          </div>
        </div>

        {/* Accounts List */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Your Accounts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userAccounts.map((account) => (
              <div
                key={account.id}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-300 dark:hover:border-primary-700 transition-colors cursor-pointer"
                onClick={() => router.push(`/accounts/${account.id}`)}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Account {account.id.slice(-8)}
                  </span>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      account.status === 'active'
                        ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                        : account.status === 'pending'
                        ? 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200'
                        : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                    }`}
                  >
                    {account.status}
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {formatCurrency(account.currentBalance)}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Principal: {formatCurrency(account.principalBalance)} •{' '}
                  {account.interestRate}% monthly
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

