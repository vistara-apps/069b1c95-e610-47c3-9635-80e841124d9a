# TokenIntel - Base Mini App

Real-time token intelligence and gasless swaps on Base, integrated with Farcaster.

## Features

- 🔍 Real-time token risk assessment
- 💱 Multi-DEX price aggregation & gasless swaps
- 💼 Wallet-native portfolio tracking
- 🤝 Community-driven token verification
- 🔔 Farcaster notifications for price alerts

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

- Next.js 15 with App Router
- React 19
- OnchainKit for Base integration
- Farcaster Frame SDK for social features
- Tailwind CSS for styling
- TypeScript for type safety

## Environment Variables

- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your Coinbase Developer Platform API key

## Learn More

- [OnchainKit Documentation](https://onchainkit.xyz)
- [Base Documentation](https://docs.base.org)
- [Farcaster Mini Apps](https://miniapps.farcaster.xyz)
