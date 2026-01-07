"use client"

import { Navbar } from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-center">Privacy Policy</h1>

        <Card>
          <CardContent className="p-8 text-gray-700 leading-relaxed">
            We respect your privacy and are committed to protecting your data.
            Information collected is used only to improve booking experience.
            <br /><br />
            {/* BUG: Mentions data protection but exposes data elsewhere */}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
