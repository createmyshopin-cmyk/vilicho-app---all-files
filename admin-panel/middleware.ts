import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

/**
 * Lets the Expo app (and browsers during dev) call JSON APIs from another origin.
 * Native Android/iOS fetch does not use CORS; this mainly helps Expo Web and tooling.
 */
export function middleware(request: NextRequest) {
  if (request.method === "OPTIONS") {
    return new NextResponse(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Authorization, Content-Type",
        "Access-Control-Max-Age": "86400",
      },
    })
  }

  const res = NextResponse.next()
  res.headers.set("Access-Control-Allow-Origin", "*")
  res.headers.set("Access-Control-Allow-Headers", "Authorization, Content-Type")
  return res
}

export const config = {
  matcher: "/api/:path*",
}
