/**
 * RAZORPAY_KEY_SECRET must never be exposed to the client.
 * NEXT_PUBLIC_RAZORPAY_KEY_ID is optional: same Key ID as dashboard (safe for mobile checkout UI).
 */
export function getRazorpayCredentials(): { keyId: string; keySecret: string } | null {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim()
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim()
  if (!keyId || !keySecret) return null
  return { keyId, keySecret }
}

/** Key ID exposed to clients for Razorpay Checkout (from env). */
export function getRazorpayKeyIdPublic(): string | null {
  return (
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID?.trim() ??
    process.env.RAZORPAY_KEY_ID?.trim() ??
    null
  )
}

export function getRazorpayEnvStatus(): {
  keyIdConfigured: boolean
  keyIdPreview: string | null
  secretConfigured: boolean
  ready: boolean
} {
  const keyId =
    process.env.RAZORPAY_KEY_ID?.trim() ?? process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID?.trim()
  const secret = process.env.RAZORPAY_KEY_SECRET?.trim()
  const keyIdConfigured = Boolean(keyId)
  const secretConfigured = Boolean(secret)
  const preview =
    keyId && keyId.length > 8 ? `${keyId.slice(0, 4)}…${keyId.slice(-4)}` : keyId ? `${keyId.slice(0, 2)}…` : null
  return {
    keyIdConfigured,
    keyIdPreview: preview,
    secretConfigured,
    ready: keyIdConfigured && secretConfigured,
  }
}
