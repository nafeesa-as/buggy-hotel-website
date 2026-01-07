"use client"

import { useEffect } from "react"

// BUG: Component that makes unnecessary API calls on hover events
export function HoverTracker({ hotelId }: { hotelId: string }) {
  useEffect(() => {
    const handleMouseMove = async (e: MouseEvent) => {
      // BUG: API call on EVERY mouse move (PC-specific, doesn't affect touch)
      if ((e.target as HTMLElement).closest("[data-hotel-card]")) {
        // BUG: Excessive API calls without debouncing
        try {
          await fetch(`/api/hotels/${hotelId}`)
          console.log("[v0] Hotel data fetched on hover")
        } catch (error) {
          // Silent failure
        }
      }
    }

    // BUG: Mouse move listener on entire document
    document.addEventListener("mousemove", handleMouseMove)

    return () => document.removeEventListener("mousemove", handleMouseMove)
  }, [hotelId])

  return null
}
