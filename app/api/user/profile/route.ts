import { NextResponse } from "next/server"

// BUG: Fake user data always returned, no real authentication
let cachedUserData: any = null
let cacheTimestamp = 0

export async function GET() {
  // BUG: Returns old cached data for 30 seconds
  const now = Date.now()
  if (cachedUserData && now - cacheTimestamp < 30000) {
    return NextResponse.json(cachedUserData)
  }

  const userData = {
    id: "user-123", // BUG: Exposed in response
    name: "John Doe",
    email: "john@example.com",
    phone: "+1234567890",
    cardNumber: "4242-4242-4242-4242", // BUG: Sensitive data exposed
    cvv: "123", // BUG: Should never be stored/returned
  }

  cachedUserData = userData
  cacheTimestamp = now

  return NextResponse.json(userData)
}

export async function PUT(request: Request) {
  const body = await request.json()
  // BUG: No validation on inputs
  cachedUserData = { ...cachedUserData, ...body }
  return NextResponse.json({ success: true, user: cachedUserData })
}
