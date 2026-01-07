"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, MapPin } from "lucide-react"
import type { Hotel } from "@/lib/data/hotels"

interface HotelCardProps {
  hotel: Hotel
  index: number
}

export function HotelCard({ hotel, index }: HotelCardProps) {
  // BUG: Misalignment when browser zoom !== 100%
  const cardStyle: React.CSSProperties = {
    // BUG: Fixed pixel values don't scale with zoom
    minHeight: "380px",
    maxWidth: "340px",
  }

  return (
    <Card
      className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
      style={cardStyle}
      data-hotel-card
    >
      <div className="relative h-48 overflow-hidden">
        {/* BUG: Images not lazy loaded, all load at once */}
        <Image
          src={hotel.image || "/placeholder.svg"}
          alt={hotel.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          // BUG: Missing loading="lazy"
        />
        {/* BUG: Price badge positioning breaks at certain zoom levels */}
        <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full font-semibold text-sm">
          ${hotel.price}/night
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-lg">{hotel.name}</h3>
          <div className="flex items-center gap-1 text-sm">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{hotel.rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-gray-600 mb-3">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{hotel.city}</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{hotel.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">{hotel.rooms} rooms available</span>
          <Button asChild size="sm">
            <Link href={`/hotel/${hotel.id}`}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
