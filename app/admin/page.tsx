"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Trash2, DollarSign, Users, Hotel, TrendingUp } from "lucide-react"
import { hotels, bookings } from "@/lib/data/hotels"

// BUG: Admin page accessible without proper authentication
export default function AdminPage() {
  const [allBookings, setAllBookings] = useState<any[]>([])
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalBookings: 0,
    totalHotels: hotels.length,
    totalUsers: 0,
  })

  useEffect(() => {
    // BUG: No auth check, anyone can access via URL
    fetchAdminData()

    // BUG: Chart re-renders every second unnecessarily
    const interval = setInterval(() => {
      console.log("[v0] Re-rendering admin stats...")
      calculateStats()
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const fetchAdminData = async () => {
    try {
      const response = await fetch("/api/bookings")
      const data = await response.json()
      setAllBookings(data.bookings || [])
      calculateStats()
    } catch (error) {
      console.error("[v0] Error fetching admin data:", error)
    }
  }

  const calculateStats = () => {
    const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0)
    const uniqueUsers = new Set(bookings.map((b) => b.userId)).size

    setStats({
      totalRevenue,
      totalBookings: bookings.length,
      totalHotels: hotels.length,
      totalUsers: uniqueUsers,
    })
  }

  const handleDeleteBooking = (bookingId: string) => {
    // BUG: No confirmation dialog, immediate deletion
    const index = bookings.findIndex((b) => b.id === bookingId)
    if (index !== -1) {
      bookings.splice(index, 1)
      fetchAdminData()
      alert("Booking deleted")
    }
  }

  const handleDeleteHotel = (hotelId: string) => {
    // BUG: Hotels can't actually be deleted from the array, but no error shown
    alert("Hotel deletion not implemented")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Panel</h1>
          <p className="text-gray-600">Manage hotels, bookings, and view analytics</p>
        </div>

        {/* Stats Cards - BUG: Heavy memory usage from constant updates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                  <p className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>+12.5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Bookings</p>
                  <p className="text-2xl font-bold">{stats.totalBookings}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Hotel className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Hotels</p>
                  <p className="text-2xl font-bold">{stats.totalHotels}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Hotel className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Users</p>
                  <p className="text-2xl font-bold">{stats.totalUsers}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bookings Management */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-6">Recent Bookings</h2>

            {/* BUG: Table columns overflow on wide screens */}
            <div className="overflow-x-auto">
              <table className="w-full" style={{ minWidth: "900px" }}>
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">ID</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Hotel</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">User ID</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Dates</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Guests</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Total</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {bookings.slice(0, 10).map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm">{booking.id}</td>
                      <td className="px-4 py-3 text-sm font-medium">{booking.hotelName}</td>
                      {/* BUG: User ID exposed */}
                      <td className="px-4 py-3 text-sm text-gray-600">{booking.userId}</td>
                      <td className="px-4 py-3 text-sm">
                        {new Date(booking.checkIn).toLocaleDateString()} -{" "}
                        {new Date(booking.checkOut).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-sm">{booking.guests}</td>
                      <td className="px-4 py-3 text-sm font-medium">${booking.totalPrice}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteBooking(booking.id)}
                          className="text-red-600 hover:text-red-800 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Hotels Management */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-6">Hotel Management</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {hotels.slice(0, 6).map((hotel) => (
                <div key={hotel.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold">{hotel.name}</h3>
                      <p className="text-sm text-gray-600">{hotel.city}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteHotel(hotel.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>${hotel.price}/night</span>
                    <span className="text-yellow-600">★ {hotel.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
