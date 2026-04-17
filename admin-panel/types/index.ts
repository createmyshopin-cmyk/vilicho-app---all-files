export type UserRole = 'admin' | 'host' | 'user';

export interface User {
  id: string;
  auth_id: string;
  display_name: string;
  phone: string;
  role: UserRole;
  coin_balance: number;
  is_active: boolean;
  joined_at: string;
}

export interface Host {
  id: string;
  user_id: string;
  category: string;
  per_minute_coins: number;
  is_online: boolean;
  is_verified: boolean;
  rating: number;
  total_calls: number;
  earnings: number;
}

export type CallStatus = 'initiated' | 'ongoing' | 'completed' | 'failed' | 'cancelled';
export type CallType = 'voice' | 'video';

export interface Call {
  id: string;
  host_user_id: string;
  user_user_id: string;
  call_type: CallType;
  status: CallStatus;
  duration_seconds: number;
  coins_deducted: number;
  created_at: string;
}

export type TransactionType = 'purchase' | 'deduct' | 'refund' | 'earning';

export interface CoinTransaction {
  id: string;
  user_id: string;
  amount: number;
  type: TransactionType;
  description: string;
  call_reference_id?: string;
  created_at: string;
}

export interface CoinPackage {
  id: string;
  name: string;
  coins: number;
  price_inr: number;
  bonus_coins: number;
  is_active: boolean;
}

export interface HostEarning {
  id: string;
  host_user_id: string;
  call_id: string;
  coins_earned: number;
  inr_equivalent: number;
  payout_status: 'pending' | 'processed' | 'failed';
  created_at: string;
}

export interface PlatformSettings {
  commission_rate_percentage: number;
  minimum_payout_amount: number;
  coin_per_inr_rate: number;
  maintenance_mode: boolean;
}
