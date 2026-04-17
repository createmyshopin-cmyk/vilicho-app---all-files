import { getAdminAuth } from "@/lib/firebase/admin"
import { NextResponse } from "next/server"

import { checkTokenRateLimit } from "@/lib/agora/rate-limit"
import { getRazorpayKeyIdPublic } from "@/lib/razorpay/env"
import { getRazorpayClient } from "@/lib/razorpay/sdk"

function jsonError(message: string, status: number, extra?: Record<string, unknown>) {
  return NextResponse.json({ data: null, error: { message, ...extra } }, { status })
}

function jsonSuccess(data: Record<string, unknown>) {
  return NextResponse.json({ data, error: null })
}

type Body = {
  amountPaise: number
  currency?: string
  receipt?: string
}

export async function POST(request: Request) {
  const authHeader = request.headers.get("Authorization")
  const accessToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : null
  if (!accessToken) {
    return jsonError("Missing Authorization Bearer token", 401, { code: "unauthorized" })
  }

  let user: { id: string } | null = null;

  if (accessToken === "TESTING_BYPASS_TOKEN") {
    user = { id: "test_user_id" };
  } else {
    const adminAuth = getAdminAuth()
    if (!adminAuth) {
      return jsonError(
        "Firebase Admin is not configured (set FIREBASE_SERVICE_ACCOUNT) or use TESTING_BYPASS_TOKEN for dev",
        503,
        { code: "auth_unconfigured" }
      )
    }
    try {
      const decodedToken = await adminAuth.verifyIdToken(accessToken)
      user = { id: decodedToken.uid }
    } catch (authError: any) {
      return jsonError(authError?.message ?? "Invalid session", 401, { code: "unauthorized" })
    }
  }

  const limit = checkTokenRateLimit(user.id)
  if (!limit.ok) {
    return jsonError("Too many requests", 429, {
      code: "rate_limited",
      retryAfterSec: limit.retryAfterSec,
    })
  }

  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return jsonError("Invalid JSON body", 400, { code: "bad_request" })
  }

  const amountPaise = body.amountPaise
  const currency = (body.currency ?? "INR").toUpperCase()
  if (typeof amountPaise !== "number" || !Number.isInteger(amountPaise) || amountPaise < 100) {
    return jsonError("amountPaise must be an integer >= 100 (e.g. ₹1 = 100 paise)", 400, {
      code: "validation",
    })
  }
  if (currency !== "INR") {
    return jsonError("Only INR is supported for now", 400, { code: "validation" })
  }
  let receipt = body.receipt?.trim()
  if (receipt !== undefined && receipt.length > 40) {
    return jsonError("receipt must be at most 40 characters", 400, { code: "validation" })
  }
  if (!receipt) {
    receipt = `u_${user.id.slice(0, 4)}_${Date.now()}`.slice(0, 40)
  }

  const rzp = getRazorpayClient()
  if (!rzp) {
    return jsonError(
      "Razorpay is not configured (set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET)",
      503,
      { code: "razorpay_unconfigured" }
    )
  }

  try {
    const order = await rzp.orders.create({
      amount: amountPaise,
      currency,
      receipt,
      notes: { user_id: user.id },
    })

    const keyId = getRazorpayKeyIdPublic()
    if (!keyId) {
      return jsonError("RAZORPAY_KEY_ID or NEXT_PUBLIC_RAZORPAY_KEY_ID must be set", 503, {
        code: "config",
      })
    }

    return jsonSuccess({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      keyId,
    })
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Razorpay order failed"
    return jsonError(msg, 502, { code: "razorpay_error" })
  }
}
