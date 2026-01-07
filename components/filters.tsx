"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

interface FiltersProps {
  onFilter: (filters: {
    city: string
    minPrice: number
    maxPrice: number
    minRating: number
  }) => void
}

export function Filters({ onFilter }: FiltersProps) {
  const [city, setCity] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 500])
  const [minRating, setMinRating] = useState(0)

  const handleApplyFilters = () => {
    onFilter({
      city,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      minRating,
    })
  }

  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm sticky top-24">
      <h3 className="font-bold text-lg mb-4">Filters</h3>

      <div className="space-y-6">
        <div>
          <Label className="mb-2 block">City</Label>
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger>
              <SelectValue placeholder="All Cities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cities</SelectItem>
              <SelectItem value="New York">New York</SelectItem>
              <SelectItem value="Miami">Miami</SelectItem>
              <SelectItem value="Los Angeles">Los Angeles</SelectItem>
              <SelectItem value="Chicago">Chicago</SelectItem>
              <SelectItem value="Boston">Boston</SelectItem>
              <SelectItem value="Denver">Denver</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="mb-2 block">
            Price Range: ${priceRange[0]} - ${priceRange[1]}
          </Label>
          <Slider value={priceRange} onValueChange={setPriceRange} min={0} max={500} step={10} className="mt-2" />
        </div>

        <div>
          <Label className="mb-2 block">Minimum Rating</Label>
          <Select value={minRating.toString()} onValueChange={(v) => setMinRating(Number.parseFloat(v))}>
            <SelectTrigger>
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">Any</SelectItem>
              <SelectItem value="4">4+ Stars</SelectItem>
              <SelectItem value="4.5">4.5+ Stars</SelectItem>
              <SelectItem value="4.8">4.8+ Stars</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={handleApplyFilters} className="w-full">
          Apply Filters
        </Button>
      </div>
    </div>
  )
}
