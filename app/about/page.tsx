"use client"

import { Navbar } from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Globe, TrendingUp } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">About LuxStay</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We're transforming the way people discover and book their perfect accommodations. With over a decade of
            experience, LuxStay has become the trusted choice for travelers worldwide.
          </p>
        </div>

        {/* Stats Section - BUG: Layout breaks on certain screen widths */}
        <div
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16"
          style={{
            // BUG: Fixed width causes issues at 1366px
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-3xl font-bold mb-2">150+</p>
              <p className="text-gray-600">Cities Worldwide</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <p className="text-3xl font-bold mb-2">2M+</p>
              <p className="text-gray-600">Happy Customers</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-3xl font-bold mb-2">500+</p>
              <p className="text-gray-600">Partner Hotels</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
              <p className="text-3xl font-bold mb-2">98%</p>
              <p className="text-gray-600">Satisfaction Rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Mission Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                At LuxStay, we believe that every journey should begin with the perfect place to stay. Our mission is to
                connect travelers with exceptional accommodations that match their unique preferences and needs.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We work tirelessly to curate a selection of hotels that meet our high standards for quality, service,
                and value. Whether you're planning a romantic getaway, a family vacation, or a business trip, we're here
                to make your booking experience seamless and enjoyable.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Team Section - BUG: Images load without optimization */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                {/* BUG: Heavy images loaded without lazy loading */}
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image src="/avatar-1.png" alt="CEO" fill className="object-cover" />
                </div>
                <h3 className="text-xl font-bold mb-1">Sarah Johnson</h3>
                <p className="text-blue-600 mb-3">CEO & Founder</p>
                <p className="text-sm text-gray-600">
                  15+ years in hospitality industry, passionate about creating memorable travel experiences.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image src="/avatar-1.png" alt="CTO" fill className="object-cover" />
                </div>
                <h3 className="text-xl font-bold mb-1">Michael Chen</h3>
                <p className="text-blue-600 mb-3">CTO</p>
                <p className="text-sm text-gray-600">
                  Technology expert focused on building seamless booking platforms and innovative solutions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image src="/avatar-1.png" alt="COO" fill className="object-cover" />
                </div>
                <h3 className="text-xl font-bold mb-1">Emily Rodriguez</h3>
                <p className="text-blue-600 mb-3">COO</p>
                <p className="text-sm text-gray-600">
                  Operations specialist ensuring every booking meets our high standards of excellence.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Values Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3">Customer First</h3>
                <p className="text-gray-600">
                  Every decision we make is guided by what's best for our customers and their travel experiences.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3">Quality Assurance</h3>
                <p className="text-gray-600">
                  We personally vet every property to ensure it meets our rigorous standards for comfort and service.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3">Innovation</h3>
                <p className="text-gray-600">
                  We continuously improve our platform with the latest technology to enhance your booking experience.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3">Transparency</h3>
                <p className="text-gray-600">
                  No hidden fees, no surprises. We believe in honest pricing and clear communication.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
