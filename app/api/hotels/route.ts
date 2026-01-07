import { NextResponse } from "next/server"
import { hotels } from "@/lib/data/hotels"

let requestCount = 0 // BUG: Stale data counter

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const city = searchParams.get("city")
  const minPrice = searchParams.get("minPrice")
  const maxPrice = searchParams.get("maxPrice")
  const minRating = searchParams.get("minRating")

  // BUG: Simulate API returning stale data every 3rd request
  requestCount++
  if (requestCount % 3 === 0) {
    // Return old cached data with different field names (API inconsistency bug)
    return NextResponse.json({
      data: hotels.slice(0, 8).map((h) => ({
        hotelId: h.id, // BUG: Inconsistent field name
        hotelName: h.name, // BUG: Inconsistent field name
        location: h.city, // BUG: Inconsistent field name
        pricePerNight: h.price,
        stars: h.rating,
        imageUrl: h.image,
        desc: h.description,
        availableRooms: h.rooms,
        facilities: h.amenities,
      })),
    })
  }

  let filtered = [...hotels]

  if (city && city !== "all") {
    filtered = filtered.filter((h) => h.city === city)
  }

  if (minPrice) {
    filtered = filtered.filter((h) => h.price >= Number.parseInt(minPrice))
  }

  if (maxPrice) {
    filtered = filtered.filter((h) => h.price <= Number.parseInt(maxPrice))
  }

  if (minRating) {
    filtered = filtered.filter((h) => h.rating >= Number.parseFloat(minRating))
  }

  return NextResponse.json({ hotels: filtered })
}
