"use client"

import type React from "react"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Users, CreditCard, AlertCircle } from "lucide-react"
import type { Hotel } from "@/lib/data/hotels"

export default function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [hotel, setHotel] = useState<Hotel | null>(null)
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState(2)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // Payment form state
  const [cardNumber, setCardNumber] = useState("")
  const [cardName, setCardName] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [cvv, setCvv] = useState("")

  useEffect(() => {
    fetchHotelDetails()
  }, [id])

  const fetchHotelDetails = async () => {
    try {
      const response = await fetch(`/api/hotels/${id}`)
      const data = await response.json()
      setHotel(data.hotel)
    } catch (error) {
      console.error("[v0] Error fetching hotel:", error)
    } finally {
      setLoading(false)
    }
  }

  // BUG: Price calculation is incorrect for stays > 3 days
  const calculateTotalPrice = () => {
    if (!hotel || !checkIn || !checkOut) return 0

    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    const days = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24))

    if (days <= 0) return 0

    // BUG: Calculation error - uses wrong formula for extended stays
    if (days <= 3) {
      return hotel.price * days
    } else {
      // BUG: Should be hotel.price * days, but uses wrong calculation
      return hotel.price * 3 + hotel.price * 0.5 * (days - 3)
    }

    // BUG: Guest count doesn't affect price (should charge more for more guests)
  }

  const calculateServiceFee = () => {
    const basePrice = calculateTotalPrice()
    // BUG: Service fee calculation is inconsistent
    return Math.round(basePrice * 0.12)
  }

  const calculateTax = () => {
    const basePrice = calculateTotalPrice()
    return Math.round(basePrice * 0.08)
  }

  const totalPrice = calculateTotalPrice() + calculateServiceFee() + calculateTax()

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    // BUG: No payment validation
    // BUG: Card details not actually processed/validated

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hotelId: id,
          checkIn,
          checkOut,
          guests,
        }),
      })

      const data = await response.json()

      if (data.success) {
        // BUG: Confirmation shows wrong hotel name sometimes
        router.push(`/booking/confirmation?bookingId=${data.booking?.id || "unknown"}`)
      }
    } catch (error) {
      console.error("[v0] Booking error:", error)
      // BUG: No error feedback to user
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">Loading booking details...</div>
      </div>
    )
  }

  if (!hotel) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">Hotel not found</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Complete Your Booking</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmitBooking}>
              {/* Travel Details */}
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Travel Details</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Check-in Date
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Check-out Date
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Number of Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number.parseInt(e.target.value))}
                      className="w-full border rounded-lg px-3 py-2"
                      required
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                    </select>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Details - BUG: No validation */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <CreditCard className="w-6 h-6" />
                    Payment Information
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Card Number</label>
                      {/* BUG: No input validation */}
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Cardholder Name</label>
                      <input
                        type="text"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Expiry Date</label>
                        <input
                          type="text"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full border rounded-lg px-3 py-2"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">CVV</label>
                        {/* BUG: CVV visible in plain text */}
                        <input
                          type="text"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value)}
                          placeholder="123"
                          className="w-full border rounded-lg px-3 py-2"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-yellow-800">
                      Your payment information is secure and encrypted. We do not store your card details.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" size="lg" className="w-full mt-6" disabled={submitting}>
                {submitting ? "Processing..." : "Confirm Booking"}
              </Button>
            </form>
          </div>

          {/* Price Summary - BUG: Wrong calculations */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Booking Summary</h2>

                <div className="mb-6">
                  <h3 className="font-semibold text-lg">{hotel.name}</h3>
                  <p className="text-sm text-gray-600">{hotel.city}</p>
                </div>

                {checkIn && checkOut && (
                  <>
                    <div className="space-y-3 py-4 border-t border-b">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">
                          ${hotel.price} ×{" "}
                          {Math.ceil(
                            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24),
                          )}{" "}
                          nights
                        </span>
                        {/* BUG: Shows wrong calculation for > 3 days */}
                        <span className="font-medium">${calculateTotalPrice()}</span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Service Fee</span>
                        <span className="font-medium">${calculateServiceFee()}</span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Taxes</span>
                        <span className="font-medium">${calculateTax()}</span>
                      </div>

                      {/* BUG: Guest count not reflected in price */}
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Guests</span>
                        <span className="font-medium">{guests}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <span className="text-lg font-bold">Total</span>
                      <span className="text-2xl font-bold text-blue-600">${totalPrice}</span>
                    </div>
                  </>
                )}

                {(!checkIn || !checkOut) && <p className="text-sm text-gray-600 py-4">Select dates to see pricing</p>}

                <div className="mt-6 pt-6 border-t space-y-2 text-sm text-gray-600">
                  <p>✓ Free cancellation before 48 hours</p>
                  <p>✓ Best price guarantee</p>
                  <p>✓ Instant confirmation</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
