'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';

export function WalletConnect() {
  return (
    <Wallet>
      <ConnectWallet className="btn-primary">
        <Avatar className="w-6 h-6" />
        <Name />
      </ConnectWallet>
    </Wallet>
  );
}
