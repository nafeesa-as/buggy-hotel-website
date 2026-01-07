"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Download, Mail } from "lucide-react"
import Link from "next/link"

function ConfirmationContent() {
  const searchParams = useSearchParams()
  const bookingId = searchParams.get("bookingId")

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold mb-2">Booking Confirmed!</h1>
            <p className="text-gray-600">Your reservation has been successfully processed</p>
          </div>

          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-600">Booking ID</span>
                  {/* BUG: Booking ID exposed in URL */}
                  <span className="font-semibold">{bookingId || "N/A"}</span>
                </div>

                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-600">Confirmation Email</span>
                  <span className="font-semibold">Sent to your email</span>
                </div>

                <div className="flex justify-between py-3">
                  <span className="text-gray-600">Status</span>
                  <span className="font-semibold text-green-600">Confirmed</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  A confirmation email has been sent to your registered email address with all booking details.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button className="flex-1 bg-transparent" variant="outline" asChild>
              <Link href="/dashboard">
                <Mail className="mr-2 h-4 w-4" />
                View My Bookings
              </Link>
            </Button>

            <Button className="flex-1 bg-transparent" variant="outline" asChild>
              <Link href="/">
                <Download className="mr-2 h-4 w-4" />
                Download Receipt
              </Link>
            </Button>
          </div>

          <div className="mt-8 text-center">
            <Button asChild>
              <Link href="/">Return to Homepage</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ConfirmationContent />
    </Suspense>
  )
}
