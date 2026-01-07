"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar-container bg-white border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link href="/" className="text-xl font-bold">
            LuxStay
          </Link>

          {/* Main Links */}
          <div className="hidden lg:flex items-center gap-6">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/search" className="hover:text-blue-600">Search</Link>

            {/* Destinations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              <button
                suppressHydrationWarning
                onClick={() => setOpen((prev) => !prev)}
                className="flex items-center gap-1 hover:text-blue-600 transition"
              >
                Destinations
                <ChevronDown className="w-4 h-4" />
              </button>

              {open && (
                <div className="absolute top-full left-0 mt-2 w-40 bg-white shadow-lg border rounded-md z-50">
                  <Link href="/search?city=goa" className="block px-4 py-2 hover:bg-gray-100">
                    Goa
                  </Link>
                  <Link href="/search?city=delhi" className="block px-4 py-2 hover:bg-gray-100">
                    Delhi
                  </Link>
                  <Link href="/search?city=bangalore" className="block px-4 py-2 hover:bg-gray-100">
                    Bangalore
                  </Link>
                </div>
              )}
            </div>

            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
            <Link href="/dashboard" className="hover:text-blue-600">Dashboard</Link>
            <Link href="/login" className="hover:text-blue-600">Login</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
