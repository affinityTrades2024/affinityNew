'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Navigation from '@/components/Navigation';
import { mockAccounts, formatCurrency, formatDate } from '@/lib/mockData';
import { Plus, Wallet } from 'lucide-react';

export default function AccountsPage() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) return null;

  const userAccounts = mockAccounts.filter((acc) => acc.userId === user.id);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Investment Accounts
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Manage your investment accounts
            </p>
          </div>
          <button className="flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors">
            <Plus className="w-5 h-5 mr-2" />
            New Account
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userAccounts.map((account) => {
            const interestEarned =
              account.currentBalance - account.principalBalance;
            return (
              <div
                key={account.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => router.push(`/accounts/${account.id}`)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg">
                    <Wallet className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-medium ${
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

                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Account {account.id.slice(-8).toUpperCase()}
                </h3>

                <div className="space-y-3 mt-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Current Balance
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {formatCurrency(account.currentBalance)}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Principal
                      </p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                        {formatCurrency(account.principalBalance)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Interest
                      </p>
                      <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                        +{formatCurrency(interestEarned)}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Interest Rate
                      </span>
                      <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                        {account.interestRate}% / month
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Created {formatDate(account.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {userAccounts.length === 0 && (
          <div className="text-center py-12">
            <Wallet className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              No accounts yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Create your first investment account to get started
            </p>
            <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors">
              Create Account
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

