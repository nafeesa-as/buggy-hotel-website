"use client"

import { Navbar } from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-10 text-center">Help Center</h1>

        <Card className="mb-4">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-2">How do I book a hotel?</h3>
            <p className="text-gray-600">
              Search for a hotel, select dates, and complete the booking process.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-4">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-2">Can I cancel my booking?</h3>
            <p className="text-gray-600">
              Cancellation policies depend on the hotel.
            </p>
          </CardContent>
        </Card>

        {/* BUG: No search or real support backend */}
      </div>
    </div>
  )
}
