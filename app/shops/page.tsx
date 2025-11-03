"use client"

import { useState } from "react"
import { ShoppingCart, Phone, MapPin, Search, Navigation } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

const shops = [
  {
    name: "M/S Assam Agriculture Agency",
    address: "Mankotta Road",
    district: "Dibrugarh",
    state: "Assam",
    contact: "+91-9435100001",
    license: "AS001",
  },
  {
    name: "M/s Godrej Consumer Products Ltd.",
    address: "G.S. Road, Rukminigaon",
    district: "Guwahati",
    state: "Assam",
    contact: "+91-9435100002",
    license: "AS002",
  },
  {
    name: "M/S N.E. Fertilizer Co.",
    address: "G.S. Road, Rukminigaon",
    district: "Guwahati",
    state: "Assam",
    contact: "+91-9435100003",
    license: "AS003",
  },
  {
    name: "M/S Brahmaputra Fertilizers",
    address: "Sibsagar Road",
    district: "Sivasagar",
    state: "Assam",
    contact: "+91-9435100004",
    license: "AS004",
  },
  {
    name: "M/S Tezpur Agrochemicals",
    address: "Tezpur Main Road",
    district: "Tezpur",
    state: "Assam",
    contact: "+91-9435100005",
    license: "AS005",
  },
  {
    name: "M/S Gujarat Fertilizers",
    address: "Ahmedabad Main Road",
    district: "Ahmedabad",
    state: "Gujarat",
    contact: "+91-9876500001",
    license: "GJ001",
  },
  {
    name: "M/S Surat Agro",
    address: "Ring Road",
    district: "Surat",
    state: "Gujarat",
    contact: "+91-9876500002",
    license: "GJ002",
  },
  {
    name: "M/S Rajkot Fertilizers",
    address: "Rajkot Highway",
    district: "Rajkot",
    state: "Gujarat",
    contact: "+91-9876500003",
    license: "GJ003",
  },
  {
    name: "M/S Vadodara Agro",
    address: "Vadodara Road",
    district: "Vadodara",
    state: "Gujarat",
    contact: "+91-9876500004",
    license: "GJ004",
  },
  {
    name: "M/S Bhavnagar Fertilizers",
    address: "Bhavnagar Main Street",
    district: "Bhavnagar",
    state: "Gujarat",
    contact: "+91-9876500005",
    license: "GJ005",
  },
  {
    name: "M/S TN Agro Fert",
    address: "Anna Salai",
    district: "Chennai",
    state: "Tamil Nadu",
    contact: "+91-9000000001",
    license: "TN001",
  },
  {
    name: "M/S Coimbatore Fertilizers",
    address: "Avinashi Road",
    district: "Coimbatore",
    state: "Tamil Nadu",
    contact: "+91-9000000002",
    license: "TN002",
  },
  {
    name: "M/S Madurai Agro",
    address: "Vaigai Road",
    district: "Madurai",
    state: "Tamil Nadu",
    contact: "+91-9000000003",
    license: "TN003",
  },
  {
    name: "M/S Salem Fert",
    address: "Salem Highway",
    district: "Salem",
    state: "Tamil Nadu",
    contact: "+91-9000000004",
    license: "TN004",
  },
  {
    name: "M/S Trichy Agro",
    address: "Trichy Main Road",
    district: "Tiruchirappalli",
    state: "Tamil Nadu",
    contact: "+91-9000000005",
    license: "TN005",
  },
  {
    name: "M/S Kerala Agro",
    address: "MG Road",
    district: "Thiruvananthapuram",
    state: "Kerala",
    contact: "+91-9845000001",
    license: "KL001",
  },
  {
    name: "M/S Kochi Fertilizers",
    address: "Marine Drive",
    district: "Kochi",
    state: "Kerala",
    contact: "+91-9845000002",
    license: "KL002",
  },
  {
    name: "M/S Calicut Agro",
    address: "Mavoor Road",
    district: "Kozhikode",
    state: "Kerala",
    contact: "+91-9845000003",
    license: "KL003",
  },
  {
    name: "M/S Kollam Fert",
    address: "Asramam Road",
    district: "Kollam",
    state: "Kerala",
    contact: "+91-9845000004",
    license: "KL004",
  },
  {
    name: "M/S Thrissur Agro",
    address: "Shornur Road",
    district: "Thrissur",
    state: "Kerala",
    contact: "+91-9845000005",
    license: "KL005",
  },
  {
    name: "M/S Delhi Fertilizers",
    address: "Ring Road",
    district: "Delhi",
    state: "Delhi",
    contact: "+91-9955000001",
    license: "DL001",
  },
  {
    name: "M/S New Delhi Agro",
    address: "Connaught Place",
    district: "Delhi",
    state: "Delhi",
    contact: "+91-9955000002",
    license: "DL002",
  },
  {
    name: "M/S Rohini Fertilizers",
    address: "Rohini Sector 10",
    district: "Delhi",
    state: "Delhi",
    contact: "+91-9955000003",
    license: "DL003",
  },
  {
    name: "M/S Dwarka Agro",
    address: "Dwarka Sector 12",
    district: "Delhi",
    state: "Delhi",
    contact: "+91-9955000004",
    license: "DL004",
  },
  {
    name: "M/S Lajpat Nagar Fert",
    address: "Lajpat Nagar Market",
    district: "Delhi",
    state: "Delhi",
    contact: "+91-9955000005",
    license: "DL005",
  },
]

export default function FertilizerShopsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedState, setSelectedState] = useState<string>("all")
  const [selectedDistrict, setSelectedDistrict] = useState<string>("all")

  const states = Array.from(new Set(shops.map((shop) => shop.state)))
  const districts =
    selectedState === "all"
      ? Array.from(new Set(shops.map((shop) => shop.district)))
      : Array.from(new Set(shops.filter((shop) => shop.state === selectedState).map((shop) => shop.district)))

  const filteredShops = shops.filter((shop) => {
    const matchesSearch =
      shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shop.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shop.district.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesState = selectedState === "all" || shop.state === selectedState
    const matchesDistrict = selectedDistrict === "all" || shop.district === selectedDistrict
    return matchesSearch && matchesState && matchesDistrict
  })

  const handleCall = (contact: string) => {
    window.location.href = `tel:${contact}`
  }

  const handleDirections = (address: string, district: string, state: string) => {
    const query = encodeURIComponent(`${address}, ${district}, ${state}`)
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg">
            <ShoppingCart className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Fertilizer Shops</h1>
            <p className="text-lg text-gray-600 mt-1">Find licensed fertilizer dealers near you</p>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Search by shop name, address, or district..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-base"
                  />
                </div>
              </div>
              <Select
                value={selectedState}
                onValueChange={(value) => {
                  setSelectedState(value)
                  setSelectedDistrict("all")
                }}
              >
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select State" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All States</SelectItem>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select District" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Districts</SelectItem>
                  {districts.map((district) => (
                    <SelectItem key={district} value={district}>
                      {district}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Showing <span className="font-semibold text-green-600">{filteredShops.length}</span> shops
              </p>
              {(selectedState !== "all" || selectedDistrict !== "all" || searchQuery) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedState("all")
                    setSelectedDistrict("all")
                  }}
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Shop Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredShops.map((shop) => (
            <Card key={shop.license} className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-bold text-gray-900 leading-tight">{shop.name}</CardTitle>
                    <CardDescription className="mt-2 flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                        {shop.license}
                      </Badge>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{shop.address}</p>
                    <p className="text-sm text-gray-600">
                      {shop.district}, {shop.state}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  <p className="text-sm font-medium text-gray-900">{shop.contact}</p>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button onClick={() => handleCall(shop.contact)} className="flex-1 bg-green-600 hover:bg-green-700">
                    <Phone className="h-4 w-4 mr-2" />
                    Call
                  </Button>
                  <Button
                    onClick={() => handleDirections(shop.address, shop.district, shop.state)}
                    variant="outline"
                    className="flex-1"
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Directions
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredShops.length === 0 && (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No shops found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
