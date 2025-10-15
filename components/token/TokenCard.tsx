'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';
import type { Token } from '@/lib/types';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface TokenCardProps {
  token: Token;
  onClick?: () => void;
}

export function TokenCard({ token, onClick }: TokenCardProps) {
  const isPositive = (token.priceChange24h ?? 0) >= 0;

  return (
    <button
      onClick={onClick}
      className="glass-card p-4 w-full text-left hover:bg-white/5 transition-all duration-200"
    >
      <div className="flex items-center gap-3 mb-3">
        {token.logoUrl ? (
          <img src={token.logoUrl} alt={token.symbol} className="w-10 h-10 rounded-full" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-semibold">{token.symbol[0]}</span>
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold">{token.symbol}</h3>
            <span className="text-sm text-gray-400">{token.name}</span>
          </div>
          {token.price && (
            <p className="text-sm text-gray-400">{formatCurrency(token.price)}</p>
          )}
        </div>
        {token.priceChange24h !== undefined && (
          <div className={`flex items-center gap-1 ${isPositive ? 'text-risk-low' : 'text-risk-high'}`}>
            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span className="font-medium">{formatPercentage(token.priceChange24h)}</span>
          </div>
        )}
      </div>
    </button>
  );
}
