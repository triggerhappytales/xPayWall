export interface PaymentConfig {
  path: string;
  priceUsd: number;
  description?: string;
}

export interface Transaction {
  id: string;
  callerWallet: string;
  endpointPath: string;
  amountUsd: number;
  platformCutUsd: number;
  status: 'success' | 'failed' | 'pending';
  timestamp: Date;
}
