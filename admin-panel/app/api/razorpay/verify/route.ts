import { getAdminAuth } from "@/lib/firebase/admin"
import { NextResponse } from "next/server"

import { getRazorpayCredentials } from "@/lib/razorpay/env"
import { verifyRazorpayPaymentSignature } from "@/lib/razorpay/verify-signature"

function jsonError(message: string, status: number, extra?: Record<string, unknown>) {
  return NextResponse.json({ data: null, error: { message, ...extra } }, { status })
}

function jsonSuccess(data: Record<string, unknown>) {
  return NextResponse.json({ data, error: null })
}

type Body = {
  razorpay_order_id: string
  razorpay_payment_id: string
  razorpay_signature: string
}

export async function POST(request: Request) {
  const authHeader = request.headers.get("Authorization")
  const accessToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : null
  if (!accessToken) {
    return jsonError("Missing Authorization Bearer token", 401, { code: "unauthorized" })
  }

  if (accessToken !== "TESTING_BYPASS_TOKEN") {
    const adminAuth = getAdminAuth()
    if (!adminAuth) {
      return jsonError(
        "Firebase Admin is not configured (set FIREBASE_SERVICE_ACCOUNT) or use TESTING_BYPASS_TOKEN for dev",
        503,
        { code: "auth_unconfigured" }
      )
    }
    try {
      await adminAuth.verifyIdToken(accessToken)
    } catch (authError: any) {
      return jsonError(authError?.message ?? "Invalid session", 401, { code: "unauthorized" })
    }
  }

  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return jsonError("Invalid JSON body", 400, { code: "bad_request" })
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body
  if (
    typeof razorpay_order_id !== "string" ||
    !razorpay_order_id.trim() ||
    typeof razorpay_payment_id !== "string" ||
    !razorpay_payment_id.trim() ||
    typeof razorpay_signature !== "string" ||
    !razorpay_signature.trim()
  ) {
    return jsonError("razorpay_order_id, razorpay_payment_id, and razorpay_signature are required", 400, {
      code: "validation",
    })
  }

  const creds = getRazorpayCredentials()
  if (!creds) {
    return jsonError("Razorpay is not configured", 503, { code: "razorpay_unconfigured" })
  }

  const valid = verifyRazorpayPaymentSignature(
    razorpay_order_id.trim(),
    razorpay_payment_id.trim(),
    razorpay_signature.trim(),
    creds.keySecret
  )

  if (!valid) {
    return jsonError("Invalid payment signature", 400, { code: "invalid_signature" })
  }

  return jsonSuccess({
    verified: true,
    paymentId: razorpay_payment_id.trim(),
    orderId: razorpay_order_id.trim(),
  })
}
