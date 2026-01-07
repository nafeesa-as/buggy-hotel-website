import { NextResponse } from "next/server"
import { hotels } from "@/lib/data/hotels"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const hotel = hotels.find((h) => h.id === id)

  if (!hotel) {
    return NextResponse.json({ error: "Hotel not found" }, { status: 404 })
  }

  return NextResponse.json({ hotel })
}
