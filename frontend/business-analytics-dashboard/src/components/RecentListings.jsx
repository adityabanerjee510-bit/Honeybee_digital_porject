import { motion } from "framer-motion"
import { Eye, ArrowRight } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"

export default function RecentListings({ data, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-card p-5 shadow-soft border border-border">
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="w-40 h-5" />
          <Skeleton className="w-20 h-8" />
        </div>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="w-full h-12" />
          ))}
        </div>
      </div>
    )
  }

  const listings = data?.slice(0, 5) || []

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white rounded-card p-5 shadow-soft border border-border"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-text">Recent Listings</h3>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
        >
          View All
          <ArrowRight className="w-3.5 h-3.5" />
        </motion.button>
      </div>

      <div className="space-y-2">
        {listings.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">No listings found</div>
        ) : (
          listings.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-4 h-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-text truncate">
                    {item.business_name || item.name || "Unnamed Business"}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {item.category || "Uncategorized"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Badge variant="secondary" className="text-xs">
                  {item.phone || "N/A"}
                </Badge>
                <span className="text-xs text-gray-400">{item.source || "YellowPages"}</span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  )
}
