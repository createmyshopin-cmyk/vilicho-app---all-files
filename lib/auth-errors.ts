/**
 * User-facing copy for @react-native-firebase/auth errors (phone, credential, etc.).
 */
export function getFirebaseAuthMessage(error: unknown): string {
  const e = error as { code?: string; message?: string } | undefined;
  const code = e?.code ?? '';

  switch (code) {
    case 'auth/too-many-requests':
      return 'Too many SMS attempts from this device. Wait a few minutes, then try again.';
    case 'auth/invalid-phone-number':
      return 'That phone number looks invalid. Check and try again.';
    case 'auth/quota-exceeded':
      return 'SMS quota exceeded. Try again later.';
    case 'auth/network-request-failed':
      return "Couldn't reach sign-in servers. Check Wi‑Fi or mobile data, then tap Send OTP again.";
    case 'auth/app-not-authorized':
      return 'App is not authorized. Check Firebase package name and SHA fingerprints.';
    case 'auth/session-expired':
    case 'auth/invalid-verification-code':
      return 'Invalid or expired code. Request a new SMS and try again.';
    case 'auth/credential-already-in-use':
      return 'This number is already linked to another account.';
    default: {
      const msg = e?.message;
      if (typeof msg === 'string' && msg.length > 0 && msg.length < 220) {
        return msg.replace(/\[auth\/[^\]]+\]\s*/g, '').trim() || 'Something went wrong. Please try again.';
      }
      return 'Something went wrong. Please try again.';
    }
  }
}

export function isSmsRateLimited(error: unknown): boolean {
  return (error as { code?: string })?.code === 'auth/too-many-requests';
}

export function isFirebaseNetworkError(error: unknown): boolean {
  return (error as { code?: string })?.code === 'auth/network-request-failed';
}
