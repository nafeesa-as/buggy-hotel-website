// Mock hotel data with intentional inconsistencies
export interface Hotel {
  id: string
  name: string
  city: string
  price: number
  rating: number
  image: string
  description: string
  rooms: number
  amenities: string[]
}

export const hotels: Hotel[] = [
  {
    id: "1",
    name: "Grand Palace Hotel",
    city: "New York",
    price: 299,
    rating: 4.8,
    image: "/luxury-hotel-exterior.png",
    description: "Experience luxury at its finest in the heart of Manhattan.",
    rooms: 15,
    amenities: ["WiFi", "Pool", "Spa", "Restaurant"],
  },
  {
    id: "2",
    name: "Sunset Beach Resort",
    city: "Miami",
    price: 450,
    rating: 4.9,
    image: "/beach-resort-sunset.jpg",
    description: "Beachfront paradise with stunning ocean views.",
    rooms: 8,
    amenities: ["WiFi", "Beach Access", "Pool", "Bar"],
  },
  {
    id: "3",
    name: "Mountain View Lodge",
    city: "Denver",
    price: 180,
    rating: 4.5,
    image: "/cozy-mountain-lodge.png",
    description: "Cozy retreat in the Rocky Mountains.",
    rooms: 12,
    amenities: ["WiFi", "Fireplace", "Hiking", "Restaurant"],
  },
  {
    id: "4",
    name: "Urban Chic Boutique",
    city: "Los Angeles",
    price: 320,
    rating: 4.7,
    image: "/modern-boutique-hotel.jpg",
    description: "Modern sophistication in downtown LA.",
    rooms: 20,
    amenities: ["WiFi", "Gym", "Rooftop Bar", "Valet"],
  },
  {
    id: "5",
    name: "Historic Downtown Inn",
    city: "Boston",
    price: 210,
    rating: 4.6,
    image: "/historic-hotel-boston.jpg",
    description: "Classic elegance with modern amenities.",
    rooms: 10,
    amenities: ["WiFi", "Restaurant", "Lounge", "Concierge"],
  },
  {
    id: "6",
    name: "Lakeside Retreat",
    city: "Chicago",
    price: 275,
    rating: 4.8,
    image: "/lakeside-hotel.jpg",
    description: "Peaceful lakefront escape with city access.",
    rooms: 18,
    amenities: ["WiFi", "Lake View", "Restaurant", "Spa"],
  },
  {
    id: "7",
    name: "Desert Oasis Hotel",
    city: "Phoenix",
    price: 195,
    rating: 4.4,
    image: "/desert-resort-oasis.jpg",
    description: "Luxurious oasis in the Arizona desert.",
    rooms: 14,
    amenities: ["WiFi", "Pool", "Golf", "Spa"],
  },
  {
    id: "8",
    name: "Riverfront Luxury Suites",
    city: "Portland",
    price: 340,
    rating: 4.9,
    image: "/riverfront-luxury-hotel.jpg",
    description: "Premium suites overlooking the Willamette River.",
    rooms: 9,
    amenities: ["WiFi", "River View", "Restaurant", "Gym"],
  },
  {
    id: "9",
    name: "Garden District B&B",
    city: "New Orleans",
    price: 165,
    rating: 4.7,
    image: "/garden-district-hotel.jpg",
    description: "Charming bed and breakfast in historic district.",
    rooms: 16,
    amenities: ["WiFi", "Breakfast", "Garden", "Patio"],
  },
  {
    id: "10",
    name: "Metropolitan Tower",
    city: "Seattle",
    price: 385,
    rating: 4.8,
    image: "/metropolitan-tower-hotel.jpg",
    description: "Sky-high luxury with panoramic city views.",
    rooms: 11,
    amenities: ["WiFi", "Skybar", "Gym", "Spa"],
  },
  {
    id: "11",
    name: "Coastal Haven Resort",
    city: "San Diego",
    price: 420,
    rating: 4.9,
    image: "/coastal-resort-california.jpg",
    description: "Exclusive coastal retreat steps from the beach.",
    rooms: 7,
    amenities: ["WiFi", "Beach", "Pool", "Restaurant"],
  },
  {
    id: "12",
    name: "Capitol Hill Residence",
    city: "Washington DC",
    price: 255,
    rating: 4.5,
    image: "/capitol-hill-hotel.jpg",
    description: "Elegant accommodations near national monuments.",
    rooms: 13,
    amenities: ["WiFi", "Breakfast", "Business Center", "Gym"],
  },
]

export interface Review {
  id: string
  hotelId: string
  userName: string
  rating: number
  comment: string
  date: string
}

export const reviews: Review[] = [
  {
    id: "1",
    hotelId: "1",
    userName: "John Smith",
    rating: 5,
    comment: "Amazing stay! The service was impeccable.",
    date: "2024-01-15",
  },
  {
    id: "2",
    hotelId: "1",
    userName: "Sarah Johnson",
    rating: 4,
    comment: "Great location, comfortable rooms.",
    date: "2024-01-10",
  },
  { id: "3", hotelId: "2", userName: "Mike Brown", rating: 5, comment: "Best beach resort ever!", date: "2024-01-20" },
  {
    id: "4",
    hotelId: "3",
    userName: "Emily Davis",
    rating: 4,
    comment: "Beautiful mountain views.",
    date: "2024-01-18",
  },
  { id: "5", hotelId: "4", userName: "Chris Wilson", rating: 5, comment: "Modern and stylish.", date: "2024-01-22" },
]

export interface Booking {
  id: string
  hotelId: string
  hotelName: string
  userId: string
  checkIn: string
  checkOut: string
  guests: number
  totalPrice: number
  status: "confirmed" | "pending" | "cancelled"
}

// In-memory storage (BUG: No persistent storage, data resets)
export const bookings: Booking[] = []

let sessionActive = true // BUG: Session doesn't actually invalidate on logout
export const setSessionActive = (active: boolean) => {
  sessionActive = active
}
export const isSessionActive = () => sessionActive
