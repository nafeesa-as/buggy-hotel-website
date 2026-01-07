"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { HotelCard } from "@/components/hotel-card"
import { Filters } from "@/components/filters"
import { Button } from "@/components/ui/button"
import { Search, TrendingUp, Award, Shield } from "lucide-react"
import Link from "next/link"
import type { Hotel } from "@/lib/data/hotels"

export default function HomePage() {
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState("featured")
  const [mounted, setMounted] = useState(false)

  const hotelsPerPage = 6

  useEffect(() => {
    setMounted(true)
    fetchHotels()
  }, [])

  const fetchHotels = async (filters?: any) => {
    setLoading(true)
    try {
      let url = "/api/hotels"
      if (filters) {
        const params = new URLSearchParams()
        if (filters.city && filters.city !== "all") params.append("city", filters.city)
        if (filters.minPrice) params.append("minPrice", filters.minPrice.toString())
        if (filters.maxPrice) params.append("maxPrice", filters.maxPrice.toString())
        if (filters.minRating) params.append("minRating", filters.minRating.toString())
        url += `?${params.toString()}`
      }

      const response = await fetch(url)
      const data = await response.json()

      if (data.hotels) {
        setHotels(data.hotels)
      } else if (data.data) {
        const normalized = data.data.map((h: any) => ({
          id: h.hotelId || h.id,
          name: h.hotelName || h.name,
          city: h.location || h.city,
          price: h.pricePerNight || h.price,
          rating: h.stars || h.rating,
          image: h.imageUrl || h.image,
          description: h.desc || h.description,
          rooms: h.availableRooms || h.rooms,
          amenities: h.facilities || h.amenities || [],
        }))
        setHotels(normalized)
      }
    } catch (error) {
      console.error("Error fetching hotels:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilter = (filters: any) => {
    setCurrentPage(1)
    fetchHotels(filters)
  }

  const handleSort = (sortType: string) => {
    setSortBy(sortType)
    const sorted = [...hotels]

    if (sortType === "price-low") sorted.sort((a, b) => a.price - b.price)
    else if (sortType === "price-high") sorted.sort((a, b) => b.price - a.price)
    else if (sortType === "rating") sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0))

    setHotels(sorted)
  }

  const indexOfLastHotel = currentPage * hotelsPerPage
  const indexOfFirstHotel = indexOfLastHotel - hotelsPerPage
  const currentHotels = hotels.slice(
    indexOfFirstHotel,
    indexOfLastHotel + (currentPage > 1 ? 1 : 0)
  )

  const totalPages = Math.ceil(hotels.length / hotelsPerPage)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[500px] bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative container mx-auto px-4 h-full flex flex-col items-center justify-center text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            Find Your Perfect Stay
          </h1>
          <p className="text-xl mb-8 max-w-2xl">
            Discover amazing hotels and resorts across the country
          </p>
          <div className="flex gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/search">
                <Search className="mr-2 h-5 w-5" />
                Search Hotels
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 border-white text-white hover:bg-white/20"
              asChild
            >
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[TrendingUp, Award, Shield].map((Icon, i) => (
            <div key={i} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">
                {i === 0 ? "Best Prices" : i === 1 ? "Top Quality" : "Secure Booking"}
              </h3>
              <p className="text-gray-600">
                {i === 0
                  ? "Guaranteed lowest rates"
                  : i === 1
                  ? "Hand-picked luxury hotels"
                  : "Safe and secure payments"}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Hotels */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Hotels</h2>

            <select
              suppressHydrationWarning
              value={sortBy}
              onChange={(e) => handleSort(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">{mounted && <Filters onFilter={handleFilter} />}</div>

            <div className="lg:col-span-3">
              {loading ? (
                <div className="text-center py-12">Loading hotels...</div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {currentHotels.map((hotel, index) => (
                      <HotelCard key={hotel.id} hotel={hotel} index={index} />
                    ))}
                  </div>

                  <div className="flex justify-center gap-2 mt-8">
                    <Button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}>
                      Previous
                    </Button>
                    <Button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
                      Next
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER (RESTORED) */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">LuxStay</h3>
            <p className="text-gray-400 text-sm">Your trusted partner for hotel bookings worldwide.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/careers">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/help">Help Center</Link></li>
              <li><Link href="/terms">Terms</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
            </ul>
          </div>

          <div className="text-sm text-gray-400">
            © 2026 LuxStay Hotels. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
