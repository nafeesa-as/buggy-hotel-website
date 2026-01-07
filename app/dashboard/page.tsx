"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, CreditCard, Settings, User, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { logout } from "@/lib/auth"

export default function DashboardPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("profile")
  const [userProfile, setUserProfile] = useState<any>(null)
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // BUG: Profile form state
  const [editName, setEditName] = useState("")
  const [editEmail, setEditEmail] = useState("")
  const [editPhone, setEditPhone] = useState("")

  useEffect(() => {
    fetchUserProfile()
    fetchBookings()
  }, [])

  const fetchUserProfile = async () => {
    try {
      const response = await fetch("/api/user/profile")
      const data = await response.json()
      // BUG: Sensitive data exposed (card number, CVV)
      setUserProfile(data)
      setEditName(data.name || "")
      setEditEmail(data.email || "")
      setEditPhone(data.phone || "")
    } catch (error) {
      console.error("[v0] Error fetching profile:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchBookings = async () => {
    try {
      // BUG: No authentication check, can see all bookings
      const response = await fetch("/api/bookings")
      const data = await response.json()
      setBookings(data.bookings || [])
    } catch (error) {
      console.error("[v0] Error fetching bookings:", error)
    }
  }

  const handleUpdateProfile = async () => {
    try {
      // BUG: No validation on inputs
      const response = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editName,
          email: editEmail,
          phone: editPhone,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setUserProfile(data.user)
        alert("Profile updated successfully!")
      }
    } catch (error) {
      console.error("[v0] Error updating profile:", error)
    }
  }

  const handleLogout = () => {
    logout()
    // BUG: Session not properly invalidated
    router.push("/")
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">Loading dashboard...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">My Dashboard</h1>
          <Button variant="outline" onClick={handleLogout} className="bg-transparent">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* BUG: Tabs component re-renders excessively when switching */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 max-w-2xl">
            <TabsTrigger value="profile">
              <User className="mr-2 h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="bookings">
              <Calendar className="mr-2 h-4 w-4" />
              My Bookings
            </TabsTrigger>
            <TabsTrigger value="payments">
              <CreditCard className="mr-2 h-4 w-4" />
              Payments
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Profile Information</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full border rounded-lg px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full border rounded-lg px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full border rounded-lg px-3 py-2"
                    />
                  </div>

                  {/* BUG: Sensitive data displayed in DevTools */}
                  {userProfile?.id && (
                    <div className="p-3 bg-gray-100 rounded text-xs text-gray-600">User ID: {userProfile.id}</div>
                  )}

                  <Button onClick={handleUpdateProfile} className="mt-4">
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bookings Tab - BUG: Shows all bookings without auth */}
          <TabsContent value="bookings">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">My Bookings</h2>

                {bookings.length === 0 ? (
                  <p className="text-gray-600">No bookings yet</p>
                ) : (
                  <div className="space-y-4">
                    {/* BUG: Table columns overflow on wide screens */}
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-sm font-medium">Booking ID</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Hotel</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Check-in</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Check-out</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Guests</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Total</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {bookings.map((booking) => (
                            <tr key={booking.id}>
                              <td className="px-4 py-3 text-sm">{booking.id}</td>
                              <td className="px-4 py-3 text-sm font-medium">{booking.hotelName}</td>
                              <td className="px-4 py-3 text-sm">{new Date(booking.checkIn).toLocaleDateString()}</td>
                              <td className="px-4 py-3 text-sm">{new Date(booking.checkOut).toLocaleDateString()}</td>
                              <td className="px-4 py-3 text-sm">{booking.guests}</td>
                              <td className="px-4 py-3 text-sm font-medium">${booking.totalPrice}</td>
                              <td className="px-4 py-3">
                                <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                  {booking.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payments Tab - BUG: Sensitive card data visible */}
          <TabsContent value="payments">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Payment Methods</h2>

                {userProfile?.cardNumber && (
                  <div className="border rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Credit Card</p>
                        {/* BUG: Full card number visible */}
                        <p className="text-sm text-gray-600">Card: {userProfile.cardNumber}</p>
                        {/* BUG: CVV should NEVER be displayed */}
                        <p className="text-sm text-gray-600">CVV: {userProfile.cvv}</p>
                      </div>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        Edit
                      </Button>
                    </div>
                  </div>
                )}

                <Button variant="outline" className="bg-transparent">
                  Add Payment Method
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Account Settings</h2>

                <div className="space-y-6">
                  <div className="border-b pb-4">
                    <h3 className="font-semibold mb-2">Email Notifications</h3>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked />
                      <span className="text-sm">Receive booking confirmations</span>
                    </label>
                    <label className="flex items-center gap-2 mt-2">
                      <input type="checkbox" defaultChecked />
                      <span className="text-sm">Receive promotional emails</span>
                    </label>
                  </div>

                  <div className="border-b pb-4">
                    <h3 className="font-semibold mb-2">Privacy</h3>
                    <Button variant="outline" className="bg-transparent">
                      Download My Data
                    </Button>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2 text-red-600">Danger Zone</h3>
                    <Button variant="destructive" className="bg-red-600 text-white">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
