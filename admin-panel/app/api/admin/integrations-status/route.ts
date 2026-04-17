import { NextResponse } from "next/server"

import { getAgoraEnvStatus } from "@/lib/agora/env"
import { getRazorpayEnvStatus } from "@/lib/razorpay/env"

export const dynamic = "force-dynamic"

export async function GET() {
  return NextResponse.json({
    data: {
      razorpay: getRazorpayEnvStatus(),
      agora: getAgoraEnvStatus(),
    },
    error: null,
  })
}
