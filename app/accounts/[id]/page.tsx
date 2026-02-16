'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Navigation from '@/components/Navigation';
import {
  mockAccounts,
  mockTransactions,
  mockInterestLogs,
  formatCurrency,
  formatDateTime,
} from '@/lib/mockData';
import { ArrowLeft, TrendingUp, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

export default function AccountDetailPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const params = useParams();
  const accountId = params.id as string;

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  const account = mockAccounts.find((acc) => acc.id === accountId);
  if (!account) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p>Account not found</p>
        </main>
      </div>
    );
  }

  const accountTransactions = mockTransactions.filter(
    (txn) => txn.accountId === accountId
  );
  const accountInterestLogs = mockInterestLogs.filter(
    (log) => log.accountId === accountId
  );
  const interestEarned = account.currentBalance - account.principalBalance;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => router.push('/accounts')}
          className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Accounts
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                Account {account.id.slice(-8).toUpperCase()}
              </h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Created {formatDateTime(account.createdAt)}
              </p>
            </div>
            <span
              className={`px-4 py-2 rounded-full text-sm font-medium ${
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Current Balance
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(account.currentBalance)}
              </p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Principal Balance
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(account.principalBalance)}
              </p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Interest Earned
              </p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                +{formatCurrency(interestEarned)}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Monthly Interest Rate
              </span>
              <span className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                {account.interestRate}%
              </span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Daily Interest Rate
              </span>
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {(account.interestRate / 30).toFixed(3)}%
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Transactions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Transactions
            </h2>
            <div className="space-y-3">
              {accountTransactions.map((txn) => {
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
                          {formatDateTime(txn.createdAt)}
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
          </div>

          {/* Interest Logs */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Daily Interest Log
            </h2>
            <div className="space-y-3">
              {accountInterestLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Daily Interest Credit
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {formatDateTime(log.creditedAt)} • Rate: {log.dailyRate}%
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                    +{formatCurrency(log.interestAmount)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

