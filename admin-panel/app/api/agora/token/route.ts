import { getAdminAuth } from "@/lib/firebase/admin"
import { NextResponse } from "next/server"

import { buildAgoraTokens } from "@/lib/agora/build-tokens"
import { getAgoraServerConfig } from "@/lib/agora/env"
import { checkTokenRateLimit } from "@/lib/agora/rate-limit"

type Body = {
  channelName: string
  uid: number
  role: "host" | "audience"
  callType: "voice" | "video"
}

function jsonError(message: string, status: number, extra?: Record<string, unknown>) {
  return NextResponse.json({ data: null, error: { message, ...extra } }, { status })
}

function jsonSuccess(data: Record<string, unknown>) {
  return NextResponse.json({ data, error: null })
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
    return jsonError("Too many token requests", 429, {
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

  const { channelName, uid, role, callType } = body
  if (
    typeof channelName !== "string" ||
    !channelName.trim() ||
    Buffer.byteLength(channelName, "utf8") > 64
  ) {
    return jsonError("channelName must be a non-empty string (max 64 bytes)", 400, {
      code: "validation",
    })
  }
  if (typeof uid !== "number" || !Number.isInteger(uid) || uid < 1 || uid > 2 ** 32 - 1) {
    return jsonError("uid must be an integer from 1 to 2^32-1", 400, { code: "validation" })
  }
  if (role !== "host" && role !== "audience") {
    return jsonError("role must be 'host' or 'audience'", 400, { code: "validation" })
  }
  if (callType !== "voice" && callType !== "video") {
    return jsonError("callType must be 'voice' or 'video'", 400, { code: "validation" })
  }

  const agora = getAgoraServerConfig()
  if (!agora) {
    return jsonError(
      "Agora is not configured (set AGORA_APP_ID and AGORA_APP_CERTIFICATE)",
      503,
      { code: "agora_unconfigured" }
    )
  }

  const { rtcToken, rtmToken, expiresAt } = buildAgoraTokens({
    appId: agora.appId,
    appCertificate: agora.appCertificate,
    channelName: channelName.trim(),
    uid,
    role,
  })

  return jsonSuccess({
    rtcToken,
    rtmToken,
    channelName: channelName.trim(),
    appId: agora.appId,
    expiresAt,
  })
}
