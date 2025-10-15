'use client';

interface MetricCardProps {
  label: string;
  value: string;
  change?: string;
  icon?: React.ReactNode;
}

export function MetricCard({ label, value, change, icon }: MetricCardProps) {
  const isPositive = change && change.startsWith('+');
  const isNegative = change && change.startsWith('-');

  return (
    <div className="metric-card">
      <div className="flex items-start justify-between mb-2">
        <span className="text-sm text-gray-400 uppercase tracking-wide">{label}</span>
        {icon && <div className="text-primary">{icon}</div>}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-semibold">{value}</span>
        {change && (
          <span className={`text-sm font-medium ${
            isPositive ? 'text-risk-low' : isNegative ? 'text-risk-high' : 'text-gray-400'
          }`}>
            {change}
          </span>
        )}
      </div>
    </div>
  );
}
