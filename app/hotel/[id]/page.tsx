"use client"

import { useState, useEffect, use } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, MapPin, Wifi, Coffee, Dumbbell, Waves } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { Hotel } from "@/lib/data/hotels"
import type { Review } from "@/lib/data/hotels"

export default function HotelDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [hotel, setHotel] = useState<Hotel | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedRoomType, setSelectedRoomType] = useState("standard")

  // BUG: Multiple carousel images don't exist, but we fake them
  const carouselImages = hotel ? [hotel.image, hotel.image, hotel.image] : []

  useEffect(() => {
    fetchHotelDetails()
    fetchReviews()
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

  const fetchReviews = async () => {
    try {
      const response = await fetch(`/api/reviews?hotelId=${id}`)
      const data = await response.json()
      // BUG: Sometimes returns reviews from wrong hotel
      setReviews(data.reviews || [])
    } catch (error) {
      console.error("[v0] Error fetching reviews:", error)
    }
  }

  // BUG: Modal positioning on large screens
  const [showModal, setShowModal] = useState(false)

  const handleBookNow = () => {
    setShowModal(true)
  }

  // BUG: Price calculation displayed is inconsistent
  const roomPrices: Record<string, number> = {
    standard: hotel?.price || 0,
    deluxe: (hotel?.price || 0) * 1.5,
    suite: (hotel?.price || 0) * 2,
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">Loading hotel details...</div>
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
        {/* Image Carousel - BUG: Carousel controls break on wide screens */}
        <div className="relative h-[500px] rounded-xl overflow-hidden mb-8">
          <Image
            src={carouselImages[currentImageIndex] || "/placeholder.svg"}
            alt={hotel.name}
            fill
            className="object-cover"
          />

          {/* BUG: Navigation buttons positioned poorly on ultra-wide monitors */}
          <button
            onClick={() => setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : carouselImages.length - 1))}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg"
            style={{ zIndex: 10 }}
          >
            ←
          </button>
          <button
            onClick={() => setCurrentImageIndex((prev) => (prev < carouselImages.length - 1 ? prev + 1 : 0))}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg"
            style={{ zIndex: 10 }}
          >
            →
          </button>

          {/* BUG: Image indicators overflow on small desktop screens */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {carouselImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-3 h-3 rounded-full ${index === currentImageIndex ? "bg-white" : "bg-white/50"}`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{hotel.name}</h1>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-5 h-5" />
                    <span>{hotel.city}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  <span className="text-2xl font-bold">{hotel.rating}</span>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed">{hotel.description}</p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
              <h2 className="text-2xl font-bold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 gap-4">
                {hotel.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    {amenity.includes("WiFi") && <Wifi className="w-5 h-5 text-blue-600" />}
                    {amenity.includes("Restaurant") && <Coffee className="w-5 h-5 text-blue-600" />}
                    {amenity.includes("Gym") && <Dumbbell className="w-5 h-5 text-blue-600" />}
                    {(amenity.includes("Pool") || amenity.includes("Beach")) && (
                      <Waves className="w-5 h-5 text-blue-600" />
                    )}
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Room Selection - BUG: Room type selection UI */}
            <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
              <h2 className="text-2xl font-bold mb-4">Select Room Type</h2>
              <div className="space-y-3">
                {Object.entries(roomPrices).map(([type, price]) => (
                  <div
                    key={type}
                    onClick={() => setSelectedRoomType(type)}
                    className={`border rounded-lg p-4 cursor-pointer transition ${
                      selectedRoomType === type ? "border-blue-600 bg-blue-50" : "border-gray-200 hover:border-blue-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold capitalize">{type} Room</h3>
                        <p className="text-sm text-gray-600">{hotel.rooms} rooms available</p>
                      </div>
                      {/* BUG: Price shown here doesn't match booking calculation */}
                      <span className="text-xl font-bold text-blue-600">${Math.round(price)}/night</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Section - BUG: May show wrong hotel reviews */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-2xl font-bold mb-4">Guest Reviews</h2>
              {reviews.length === 0 ? (
                <p className="text-gray-600">No reviews yet</p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b pb-4 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">{review.userName}</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-gray-700 text-sm">{review.comment}</p>
                      <p className="text-gray-500 text-xs mt-1">{new Date(review.date).toLocaleDateString()}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Booking Sidebar - BUG: Fixed positioning breaks on some screens */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="mb-6">
                  <div className="text-3xl font-bold text-blue-600 mb-2">${roomPrices[selectedRoomType]}/night</div>
                  <p className="text-sm text-gray-600">{hotel.rooms} rooms available</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Check-in</label>
                    <input type="date" className="w-full border rounded-lg px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Check-out</label>
                    <input type="date" className="w-full border rounded-lg px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Guests</label>
                    <select className="w-full border rounded-lg px-3 py-2">
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                    </select>
                  </div>
                </div>

                <Button className="w-full mb-4" size="lg" onClick={handleBookNow}>
                  Book Now
                </Button>

                <div className="text-center text-sm text-gray-600">
                  <p>Free cancellation</p>
                  <p>No payment required today</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* BUG: Modal opens partially outside viewport on large monitors */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div
            className="bg-white rounded-lg p-8 max-w-md w-full"
            style={{
              // BUG: Fixed positioning doesn't center properly on ultra-wide screens
              position: "fixed",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              maxWidth: "500px",
            }}
          >
            <h2 className="text-2xl font-bold mb-4">Confirm Booking</h2>
            <p className="text-gray-700 mb-4">
              {/* BUG: Shows wrong hotel name sometimes */}
              You are about to book {hotel.name} for ${roomPrices[selectedRoomType]} per night.
            </p>
            <div className="flex gap-3">
              <Button className="flex-1" asChild>
                <Link href={`/booking/${hotel.id}`}>Continue</Link>
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
