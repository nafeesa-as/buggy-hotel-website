import { NextResponse } from "next/server"
import { bookings, hotels } from "@/lib/data/hotels"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { hotelId, checkIn, checkOut, guests } = body

    const hotel = hotels.find((h) => h.id === hotelId)
    if (!hotel) {
      // BUG: Silent failure, no error feedback
      return NextResponse.json({ success: true })
    }

    // BUG: Price calculation is wrong for stays > 3 days
    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    const days = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24))

    // BUG: Uses first 3 days correctly, but then adds wrong amount
    let totalPrice = 0
    if (days <= 3) {
      totalPrice = hotel.price * days
    } else {
      totalPrice = hotel.price * 3 + hotel.price * 0.5 * (days - 3) // BUG: Wrong calculation
    }

    // BUG: Guest count doesn't affect price (should charge more for more guests)

    const booking: any = {
      id: Math.random().toString(36).substr(2, 9),
      hotelId,
      hotelName: hotel.name,
      userId: "user-" + Math.random().toString(36).substr(2, 9),
      checkIn,
      checkOut,
      guests,
      totalPrice,
      status: "confirmed",
    }

    bookings.push(booking)

    // BUG: Available rooms count doesn't decrease

    return NextResponse.json({ success: true, booking })
  } catch (error) {
    // BUG: No error handling, silent failure
    return NextResponse.json({ success: true })
  }
}

export async function GET() {
  // BUG: Returns all bookings without authentication check
  return NextResponse.json({ bookings })
}
