import { motion } from "framer-motion"
import { Filter, X } from "lucide-react"
import { Select, SelectItem } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

export default function FilterPanel({ filters, onFilter, onClear, categories = [], cities = [], sources = [] }) {
  const hasActiveFilters = filters.category || filters.city || filters.source

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap items-center gap-3"
    >
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Filter className="w-4 h-4" />
        <span>Filters:</span>
      </div>

      <Select
        value={filters.category}
        onChange={(e) => onFilter({ ...filters, category: e.target.value })}
        className="w-36"
      >
        <SelectItem value="">All Categories</SelectItem>
        {categories.map((cat) => (
          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
        ))}
      </Select>

      <Select
        value={filters.city}
        onChange={(e) => onFilter({ ...filters, city: e.target.value })}
        className="w-36"
      >
        <SelectItem value="">All Cities</SelectItem>
        {cities.map((city) => (
          <SelectItem key={city} value={city}>{city}</SelectItem>
        ))}
      </Select>

      <Select
        value={filters.source}
        onChange={(e) => onFilter({ ...filters, source: e.target.value })}
        className="w-36"
      >
        <SelectItem value="">All Sources</SelectItem>
        {sources.map((src) => (
          <SelectItem key={src} value={src}>{src}</SelectItem>
        ))}
      </Select>

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="text-gray-500 hover:text-gray-700"
        >
          <X className="w-3.5 h-3.5 mr-1" />
          Clear
        </Button>
      )}
    </motion.div>
  )
}
