// /lib/api-client.ts

import { auth } from './firebase';

// Replace with your local IP if running on physical device, e.g., 'http://192.168.1.100:3000'
const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000';

// Change this to true when using a real Supabase setup
const USE_MOCK_AUTH = true;
const MOCK_TOKEN = "TESTING_BYPASS_TOKEN";

/**
 * Utility to fetch the current auth token
 */
export async function getAuthToken(): Promise<string | null> {
  if (USE_MOCK_AUTH) {
    return MOCK_TOKEN;
  }
  // Fetch actual Firebase token
  const user = auth.currentUser;
  if (user) {
    return await user.getIdToken();
  }
  
  return null;
}

/**
 * Base fetcher with Authorization header injected
 */
async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const token = await getAuthToken();
  const headers = new Headers(options?.headers);
  headers.set('Content-Type', 'application/json');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const parsed = await response.json();

  if (!response.ok || parsed.error) {
    throw new Error(parsed.error?.message || response.statusText || "API Error");
  }

  return parsed.data as T;
}

// ==========================================
// Integrations
// ==========================================

export async function fetchAgoraToken(params: {
  channelName: string;
  uid: number;
  role: 'host' | 'audience';
  callType: 'voice' | 'video';
}) {
  return apiFetch<{ rtcToken: string; rtmToken: string; channelName: string; appId: string; expiresAt: string }>('/api/agora/token', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function createRazorpayOrder(amountPaise: number, currency = 'INR') {
  return apiFetch<{ orderId: string; amount: number; currency: string; receipt: string; keyId: string }>('/api/razorpay/order', {
    method: 'POST',
    body: JSON.stringify({ amountPaise, currency }),
  });
}
