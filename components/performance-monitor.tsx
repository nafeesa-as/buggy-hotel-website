"use client"

import { useEffect, useState } from "react"

// BUG: Performance monitoring component that ironically causes performance issues
export function PerformanceMonitor() {
  const [metrics, setMetrics] = useState({
    fps: 60,
    memory: 0,
    renderCount: 0,
  })

  useEffect(() => {
    // BUG: Infinite re-render on resize (PC-specific)
    if (typeof window !== "undefined") {
      const handleResize = () => {
        // BUG: Heavy operation on every resize
        console.log("[v0] Window resized:", window.innerWidth, window.innerHeight)
        setMetrics((prev) => ({
          ...prev,
          renderCount: prev.renderCount + 1,
        }))
      }

      // BUG: No debouncing on resize event
      window.addEventListener("resize", handleResize)

      return () => window.removeEventListener("resize", handleResize)
    }
  }, []) // BUG: Missing dependencies could cause stale closures

  useEffect(() => {
    // BUG: Memory leak - interval not properly cleaned up in all cases
    let frameCount = 0
    let lastTime = performance.now()

    const interval = setInterval(() => {
      const currentTime = performance.now()
      const fps = Math.round(1000 / (currentTime - lastTime))
      lastTime = currentTime

      // BUG: Checking performance.memory which is non-standard
      const memory = (performance as any).memory?.usedJSHeapSize || 0

      setMetrics((prev) => ({
        fps: isNaN(fps) ? prev.fps : fps,
        memory: Math.round(memory / 1048576), // Convert to MB
        renderCount: prev.renderCount,
      }))

      frameCount++
    }, 100) // BUG: Runs every 100ms, too frequent

    return () => clearInterval(interval)
  }, [])

  // Don't render in production (invisible but still runs)
  return null
}
