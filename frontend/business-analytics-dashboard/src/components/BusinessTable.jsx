import { motion } from "framer-motion"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"

const columns = [
  { key: "business_name", label: "Business Name", width: "w-[22%]" },
  { key: "category", label: "Category", width: "w-[15%]" },
  { key: "city", label: "City", width: "w-[12%]" },
  { key: "phone", label: "Phone", width: "w-[15%]" },
  { key: "source", label: "Source", width: "w-[12%]" },
  { key: "address", label: "Address", width: "w-[24%]" },
]

export default function BusinessTable({ data, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-card shadow-soft border border-border overflow-hidden">
        <div className="p-4 border-b border-border">
          <Skeleton className="w-48 h-5" />
        </div>
        <div className="divide-y divide-border">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="p-4 flex gap-4">
              <Skeleton className="w-1/4 h-4" />
              <Skeleton className="w-1/6 h-4" />
              <Skeleton className="w-1/6 h-4" />
              <Skeleton className="w-1/6 h-4" />
              <Skeleton className="w-1/6 h-4" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  const listings = data || []

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-card shadow-soft border border-border overflow-hidden"
    >
      <div className="p-4 border-b border-border">
        <h3 className="text-sm font-semibold text-gray-text">Business Listings</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50/80 border-b border-border">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`${col.width} px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider sticky top-0`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {listings.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-gray-400">
                  <div className="flex flex-col items-center gap-2">
                    <svg className="w-12 h-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-medium">No Business Listings Found</span>
                  </div>
                </td>
              </tr>
            ) : (
              listings.map((item, index) => (
                <motion.tr
                  key={item.id || index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="hover:bg-gray-50/60 transition-colors group"
                >
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-gray-text truncate max-w-[200px]">
                      {item.business_name || item.name || "N/A"}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge variant="secondary" className="text-xs font-normal">
                      {item.category || "N/A"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5 text-gray-600">
                    {item.city || "N/A"}
                  </td>
                  <td className="px-4 py-3.5">
                    {item.phone ? (
                      <span className="text-gray-700 font-mono text-xs">{item.phone}</span>
                    ) : (
                      <Badge variant="warning" className="text-xs">Not Available</Badge>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-gray-600">
                    {item.source || "YellowPages"}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-gray-500 truncate max-w-[180px] block" title={item.address}>
                      {item.address || "N/A"}
                    </span>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
