'use client';

import { Shield, AlertTriangle, AlertCircle } from 'lucide-react';

interface RiskBadgeProps {
  level: 'low' | 'medium' | 'high';
  score?: number;
}

export function RiskBadge({ level, score }: RiskBadgeProps) {
  const config = {
    low: {
      icon: Shield,
      label: 'Low Risk',
      className: 'risk-badge-low',
    },
    medium: {
      icon: AlertTriangle,
      label: 'Medium Risk',
      className: 'risk-badge-medium',
    },
    high: {
      icon: AlertCircle,
      label: 'High Risk',
      className: 'risk-badge-high',
    },
  };

  const { icon: Icon, label, className } = config[level];

  return (
    <div className={`${className} flex items-center gap-2`}>
      <Icon className="w-4 h-4" />
      <span>{label}</span>
      {score !== undefined && <span className="font-semibold">({score}/100)</span>}
    </div>
  );
}
