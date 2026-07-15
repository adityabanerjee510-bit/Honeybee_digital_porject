import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Skeleton } from "@/components/ui/skeleton"
import { MapPin } from "lucide-react"

const CITIES = [
  { name: "Hyderabad", count: 120 },
  { name: "Mumbai", count: 95 },
  { name: "Delhi", count: 110 },
  { name: "Kolkata", count: 65 },
  { name: "Bangalore", count: 85 },
  { name: "Pune", count: 45 },
]

export default function IndiaMap({ listings, loading }) {
  const [hoveredCity, setHoveredCity] = useState(null)

  const activeCities = useMemo(() => {
    if (!listings || !Array.isArray(listings) || listings.length === 0) return []
    const citySet = new Set()
    listings.forEach((item) => {
      if (item && item.city) citySet.add(item.city.trim())
    })
    return CITIES.filter((city) => citySet.has(city.name))
  }, [listings])

  const displayCities = activeCities.length > 0 ? activeCities : CITIES

  if (loading) {
    return (
      <div className="bg-white rounded-card p-5 shadow-soft border border-border h-[400px]">
        <Skeleton className="w-40 h-5 mb-4" />
        <Skeleton className="w-full h-[340px]" />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-card p-5 shadow-soft border border-border h-[400px]"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-text">Business Locations</h3>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="w-2 h-2 rounded-full bg-primary" />
          Active Cities
        </div>
      </div>

      <div className="relative h-[300px] bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#2563EB" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="#2563EB" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="20" fill="none" stroke="#2563EB" strokeWidth="0.5" />
          </svg>
        </div>
        
        <div className="grid grid-cols-2 gap-4 w-full px-8">
          {displayCities.map((city, index) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredCity(city)}
              onMouseLeave={() => setHoveredCity(null)}
              className="relative flex items-center gap-3 p-3 rounded-xl bg-white shadow-sm border border-border hover:shadow-md transition-all cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-text">{city.name}</p>
                <p className="text-xs text-gray-500">{city.count} businesses</p>
              </div>
              
              <AnimatePresence>
                {hoveredCity?.name === city.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-text text-white text-xs px-2 py-1 rounded-md whitespace-nowrap"
                  >
                    {city.name}: {city.count} businesses
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-3">
        {displayCities.map((city) => (
          <div key={city.name} className="flex items-center gap-1.5 text-xs text-gray-600">
            <span className="w-2 h-2 rounded-full bg-primary" />
            {city.name}
          </div>
        ))}
      </div>
    </motion.div>
  )
}