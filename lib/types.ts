export interface Token {
  address: string;
  name: string;
  symbol: string;
  logoUrl?: string;
  decimals: number;
  price?: number;
  priceChange24h?: number;
  marketCap?: number;
  volume24h?: number;
  holders?: number;
  riskScore?: number;
  honeypotStatus?: boolean;
  transferTax?: number;
  auditStatus?: 'audited' | 'unaudited' | 'unknown';
}

export interface TokenMetrics {
  totalCap: number;
  liquidity: number;
  holders: number;
  fdv: number;
}

export interface RiskAssessment {
  score: number;
  level: 'low' | 'medium' | 'high';
  honeypot: boolean;
  transferTax: number;
  audited: boolean;
  warnings: string[];
}

export interface PortfolioToken {
  token: Token;
  balance: number;
  value: number;
  priceChange24h: number;
}

export interface SwapQuote {
  tokenIn: Token;
  tokenOut: Token;
  amountIn: string;
  amountOut: string;
  priceImpact: number;
  route: string[];
  gasEstimate: string;
}
