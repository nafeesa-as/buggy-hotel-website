"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { HotelCard } from "@/components/hotel-card"
import { Filters } from "@/components/filters"
import { Button } from "@/components/ui/button"
import type { Hotel } from "@/lib/data/hotels"

function SearchPageContent() {
  const searchParams = useSearchParams()
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState("featured")
  const [currentPage, setCurrentPage] = useState(1)
  const hotelsPerPage = 9

  useEffect(() => {
    const city = searchParams.get("city")
    fetchHotels(city ? { city } : undefined)
  }, [searchParams])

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

      // BUG: Handle inconsistent API response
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
      console.error("[v0] Error fetching hotels:", error)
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

    if (sortType === "price-low") {
      // BUG: Sorting broken after filtering
      sorted.sort((a, b) => a.price - b.price)
    } else if (sortType === "price-high") {
      sorted.sort((a, b) => b.price - a.price)
    } else if (sortType === "rating") {
      // BUG: Rating sort incorrect with filtered data
      sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    }

    setHotels(sorted)
  }

  // BUG: Pagination bug - skips hotels
  const indexOfLastHotel = currentPage * hotelsPerPage
  const indexOfFirstHotel = indexOfLastHotel - hotelsPerPage
  const currentHotels = hotels.slice(indexOfFirstHotel, indexOfLastHotel)

  const totalPages = Math.ceil(hotels.length / hotelsPerPage)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Search Hotels</h1>

        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">{hotels.length} hotels found</p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Filters onFilter={handleFilter} />
          </div>

          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-12">Loading hotels...</div>
            ) : (
              <>
                {/* BUG: Table layout breaks on wide screens */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {currentHotels.map((hotel, index) => (
                    <HotelCard key={hotel.id} hotel={hotel} index={index} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </Button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        onClick={() => setCurrentPage(page)}
                        size="sm"
                      >
                        {page}
                      </Button>
                    ))}

                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchPageContent />
    </Suspense>
  )
}
