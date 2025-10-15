'use client';

import { useState } from 'react';
import { SearchBar } from '@/components/ui/SearchBar';
import { PopularTokens } from '@/components/token/PopularTokens';
import { PortfolioSummary } from '@/components/portfolio/PortfolioSummary';
import { WalletConnect } from '@/components/wallet/WalletConnect';
import { Bell, Settings2, TrendingUp } from 'lucide-react';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log('Searching for:', query);
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-card border-b border-white/10 sticky top-0 z-50 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gradient">TokenIntel</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors duration-200">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors duration-200">
                <Settings2 className="w-5 h-5" />
              </button>
              <WalletConnect />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Token Intelligence Dashboard</h2>
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Portfolio Summary */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Portfolio Overview</h2>
          <PortfolioSummary />
        </div>

        {/* Popular Tokens */}
        <PopularTokens />

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-2 gap-4">
          <button className="btn-primary">
            Analyze Token
          </button>
          <button className="btn-secondary">
            Quick Swap
          </button>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-card border-t border-white/10 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-around">
            <button className="flex flex-col items-center gap-1 text-primary">
              <TrendingUp className="w-6 h-6" />
              <span className="text-xs font-medium">Dashboard</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-fg transition-colors duration-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
              <span className="text-xs font-medium">Swap</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-fg transition-colors duration-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <span className="text-xs font-medium">Portfolio</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-fg transition-colors duration-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-xs font-medium">Profile</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
