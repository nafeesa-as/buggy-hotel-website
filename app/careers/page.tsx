"use client"

import { Navbar } from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"
import { Briefcase, Users, Globe } from "lucide-react"

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Careers at LuxStay</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Join our mission to redefine how the world experiences travel.
          </p>
        </div>

        {/* Why Join Us */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Card>
            <CardContent className="p-6 text-center">
              <Briefcase className="w-10 h-10 mx-auto mb-4 text-blue-600" />
              <h3 className="text-xl font-bold mb-2">Meaningful Work</h3>
              <p className="text-gray-600">Build products used by millions globally.</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Users className="w-10 h-10 mx-auto mb-4 text-green-600" />
              <h3 className="text-xl font-bold mb-2">Collaborative Team</h3>
              <p className="text-gray-600">Work with passionate and talented people.</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Globe className="w-10 h-10 mx-auto mb-4 text-purple-600" />
              <h3 className="text-xl font-bold mb-2">Global Impact</h3>
              <p className="text-gray-600">Help shape travel experiences worldwide.</p>
            </CardContent>
          </Card>
        </div>

        {/* Open Positions - BUG: No real application flow */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Open Positions</h2>

          <Card className="mb-4">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold">Frontend Developer</h3>
              <p className="text-gray-600">Next.js · React · Remote</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold">Backend Engineer</h3>
              <p className="text-gray-600">Node.js · APIs · Cloud</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
