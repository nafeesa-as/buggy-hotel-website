"use client"

import { Navbar } from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-center">Terms of Service</h1>

        <Card>
          <CardContent className="p-8 text-gray-700 leading-relaxed">
            By using LuxStay, you agree to our terms and conditions. All bookings
            are subject to availability and individual hotel policies.
            <br /><br />
            LuxStay is not responsible for losses caused by incorrect information
            provided by hotels.
          </CardContent>
        </Card>

        {/* BUG: No last-updated date */}
      </div>
    </div>
  )
}
