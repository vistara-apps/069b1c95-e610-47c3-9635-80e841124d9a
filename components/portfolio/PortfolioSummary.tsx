'use client';

import { Wallet, TrendingUp, DollarSign, Activity } from 'lucide-react';
import { MetricCard } from '@/components/ui/MetricCard';

export function PortfolioSummary() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <MetricCard
        label="Total Value"
        value="$12,847.32"
        change="+5.24%"
        icon={<DollarSign className="w-5 h-5" />}
      />
      <MetricCard
        label="24h Change"
        value="+$654.12"
        change="+5.24%"
        icon={<TrendingUp className="w-5 h-5" />}
      />
      <MetricCard
        label="Tokens"
        value="8"
        icon={<Wallet className="w-5 h-5" />}
      />
      <MetricCard
        label="Active Alerts"
        value="3"
        icon={<Activity className="w-5 h-5" />}
      />
    </div>
  );
}
