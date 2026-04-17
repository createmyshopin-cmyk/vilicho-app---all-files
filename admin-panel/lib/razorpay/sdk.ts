import Razorpay from "razorpay"

import { getRazorpayCredentials } from "./env"

export function getRazorpayClient(): Razorpay | null {
  const c = getRazorpayCredentials()
  if (!c) return null
  return new Razorpay({ key_id: c.keyId, key_secret: c.keySecret })
}
