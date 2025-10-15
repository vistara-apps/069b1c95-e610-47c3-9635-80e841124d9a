'use client';

import { TokenCard } from './TokenCard';
import type { Token } from '@/lib/types';

const POPULAR_TOKENS: Token[] = [
  {
    address: '0x4200000000000000000000000000000000000006',
    name: 'Wrapped Ether',
    symbol: 'WETH',
    decimals: 18,
    price: 3241.90,
    priceChange24h: 2.45,
    marketCap: 389000000000,
  },
  {
    address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
    name: 'USD Coin',
    symbol: 'USDC',
    decimals: 6,
    price: 1.00,
    priceChange24h: 0.01,
    marketCap: 34000000000,
  },
  {
    address: '0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb',
    name: 'Dai Stablecoin',
    symbol: 'DAI',
    decimals: 18,
    price: 1.00,
    priceChange24h: -0.02,
    marketCap: 5300000000,
  },
];

export function PopularTokens() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Popular Exchanges</h2>
        <button className="text-sm text-primary hover:text-accent transition-colors duration-200">
          View All
        </button>
      </div>
      <div className="space-y-2">
        {POPULAR_TOKENS.map((token) => (
          <TokenCard key={token.address} token={token} />
        ))}
      </div>
    </div>
  );
}
