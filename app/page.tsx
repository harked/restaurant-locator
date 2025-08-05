"use client"

import { useState } from "react"
import { Search, MapPin, Star, Phone, Clock, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Mock restaurant data
const restaurants = [
  {
    id: 1,
    name: "Bella Vista Italian",
    cuisine: "Italian",
    rating: 4.5,
    address: "123 Main St, Downtown",
    phone: "(555) 123-4567",
    hours: "11:00 AM - 10:00 PM",
    distance: "0.3 miles",
    image: "/placeholder.svg?height=200&width=300",
    lat: 40.7128,
    lng: -74.006,
  },
  {
    id: 2,
    name: "Sakura Sushi Bar",
    cuisine: "Japanese",
    rating: 4.7,
    address: "456 Oak Ave, Midtown",
    phone: "(555) 234-5678",
    hours: "5:00 PM - 11:00 PM",
    distance: "0.5 miles",
    image: "/placeholder.svg?height=200&width=300",
    lat: 40.7589,
    lng: -73.9851,
  },
  {
    id: 3,
    name: "Spice Garden",
    cuisine: "Indian",
    rating: 4.3,
    address: "789 Pine St, Uptown",
    phone: "(555) 345-6789",
    hours: "12:00 PM - 9:00 PM",
    distance: "0.8 miles",
    image: "/placeholder.svg?height=200&width=300",
    lat: 40.7831,
    lng: -73.9712,
  },
  {
    id: 4,
    name: "Le Petit Bistro",
    cuisine: "French",
    rating: 4.6,
    address: "321 Elm St, Old Town",
    phone: "(555) 456-7890",
    hours: "6:00 PM - 12:00 AM",
    distance: "1.2 miles",
    image: "/placeholder.svg?height=200&width=300",
    lat: 40.7505,
    lng: -73.9934,
  },
  {
    id: 5,
    name: "Taco Libre",
    cuisine: "Mexican",
    rating: 4.4,
    address: "654 Cedar Ave, South Side",
    phone: "(555) 567-8901",
    hours: "11:00 AM - 11:00 PM",
    distance: "1.5 miles",
    image: "/placeholder.svg?height=200&width=300",
    lat: 40.7282,
    lng: -74.0776,
  },
  {
    id: 6,
    name: "Dragon Palace",
    cuisine: "Chinese",
    rating: 4.2,
    address: "987 Maple Dr, East End",
    phone: "(555) 678-9012",
    hours: "11:30 AM - 10:30 PM",
    distance: "2.1 miles",
    image: "/placeholder.svg?height=200&width=300",
    lat: 40.7614,
    lng: -73.9776,
  },
]

const cuisineTypes = ["All", "Italian", "Japanese", "Indian", "French", "Mexican", "Chinese"]

export default function RestaurantLocator() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("distance")
  const [selectedRestaurant, setSelectedRestaurant] = useState<number | null>(null)

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch =
      restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCuisine =
      selectedCuisines.length === 0 || selectedCuisines.includes("All") || selectedCuisines.includes(restaurant.cuisine)
    return matchesSearch && matchesCuisine
  })

  const sortedRestaurants = [...filteredRestaurants].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating
      case "distance":
        return Number.parseFloat(a.distance) - Number.parseFloat(b.distance)
      case "name":
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

  const handleCuisineChange = (cuisine: string, checked: boolean) => {
    if (cuisine === "All") {
      setSelectedCuisines(checked ? ["All"] : [])
    } else {
      setSelectedCuisines((prev) => {
        const filtered = prev.filter((c) => c !== "All")
        return checked ? [...filtered, cuisine] : filtered.filter((c) => c !== cuisine)
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Restaurant Locator</h1>
            <Badge variant="secondary" className="text-sm">
              {sortedRestaurants.length} restaurants found
            </Badge>
          </div>
        </div>
      </header>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search restaurants or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Cuisine Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="min-w-[140px] bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Cuisines
                  {selectedCuisines.length > 0 && (
                    <Badge variant="secondary" className="ml-2">
                      {selectedCuisines.length}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                {cuisineTypes.map((cuisine) => (
                  <DropdownMenuCheckboxItem
                    key={cuisine}
                    checked={selectedCuisines.includes(cuisine)}
                    onCheckedChange={(checked) => handleCuisineChange(cuisine, checked)}
                  >
                    {cuisine}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Sort By */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="min-w-[140px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="distance">Distance</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
                <SelectItem value="name">Name</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Map Section */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="h-[600px] bg-gray-100 relative flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg font-medium">Interactive Map</p>
                <p className="text-gray-400 text-sm mt-2">
                  Map showing {sortedRestaurants.length} restaurant locations
                </p>
              </div>

              {/* Map Markers Overlay */}
              <div className="absolute inset-0 pointer-events-none">
                {sortedRestaurants.slice(0, 6).map((restaurant, index) => (
                  <div
                    key={restaurant.id}
                    className="absolute pointer-events-auto"
                    style={{
                      left: `${20 + (index % 3) * 30}%`,
                      top: `${20 + Math.floor(index / 3) * 40}%`,
                    }}
                  >
                    <Button
                      size="sm"
                      variant={selectedRestaurant === restaurant.id ? "default" : "secondary"}
                      className="rounded-full h-8 w-8 p-0 shadow-lg"
                      onClick={() => setSelectedRestaurant(selectedRestaurant === restaurant.id ? null : restaurant.id)}
                    >
                      {index + 1}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Restaurant List */}
          <div className="space-y-4 max-h-[600px] overflow-y-auto">
            {sortedRestaurants.map((restaurant, index) => (
              <Card
                key={restaurant.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedRestaurant === restaurant.id ? "ring-2 ring-blue-500" : ""
                }`}
                onClick={() => setSelectedRestaurant(selectedRestaurant === restaurant.id ? null : restaurant.id)}
              >
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <img
                      src={restaurant.image || "/placeholder.svg"}
                      alt={restaurant.name}
                      className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900 truncate">{restaurant.name}</h3>
                          <Badge variant="outline" className="text-xs">
                            {restaurant.cuisine}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{restaurant.rating}</span>
                        </div>
                      </div>

                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3 w-3" />
                          <span className="truncate">{restaurant.address}</span>
                          <Badge variant="secondary" className="text-xs ml-auto">
                            {restaurant.distance}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-3 w-3" />
                          <span>{restaurant.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          <span>{restaurant.hours}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {sortedRestaurants.length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No restaurants found</h3>
                  <p className="text-gray-500">Try adjusting your search criteria or filters</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
