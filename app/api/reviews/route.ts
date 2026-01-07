import { NextResponse } from "next/server"
import { reviews } from "@/lib/data/hotels"

let reviewRequestCount = 0

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const hotelId = searchParams.get("hotelId")

  if (!hotelId) {
    return NextResponse.json({ error: "Hotel ID required" }, { status: 400 })
  }

  // BUG: Every 4th request returns reviews from wrong hotel
  reviewRequestCount++
  if (reviewRequestCount % 4 === 0) {
    const wrongHotelId = hotelId === "1" ? "2" : "1"
    const wrongReviews = reviews.filter((r) => r.hotelId === wrongHotelId)
    return NextResponse.json({ reviews: wrongReviews })
  }

  const hotelReviews = reviews.filter((r) => r.hotelId === hotelId)
  return NextResponse.json({ reviews: hotelReviews })
}
