import { isFirebaseNetworkError } from './auth-errors';

/** Retries only on auth/network-request-failed (timeouts, flaky mobile data). */
export async function withFirebaseNetworkRetry<T>(
  operation: () => Promise<T>,
  maxAttempts = 3
): Promise<T> {
  let last: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (e) {
      last = e;
      if (isFirebaseNetworkError(e) && attempt < maxAttempts) {
        const delayMs = attempt === 1 ? 800 : 2000;
        await new Promise((r) => setTimeout(r, delayMs));
        continue;
      }
      throw e;
    }
  }
  throw last;
}
