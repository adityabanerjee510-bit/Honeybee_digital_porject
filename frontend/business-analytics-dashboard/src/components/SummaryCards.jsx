import { motion } from "framer-motion"
import { Database, LayoutGrid, Globe, Phone, PhoneOff } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

const cards = [
  {
    key: "total_listings",
    label: "Total Listings",
    icon: Database,
    color: "bg-blue-50 text-blue-600",
    dataKey: "total_listings",
  },
  {
    key: "total_categories",
    label: "Total Categories",
    icon: LayoutGrid,
    color: "bg-purple-50 text-purple-600",
    dataKey: "total_categories",
  },
  {
    key: "source",
    label: "Source",
    icon: Globe,
    color: "bg-indigo-50 text-indigo-600",
    dataKey: "Sources_Name",
    formatter: (val) => val?.source || "N/A",
  },
  {
    key: "phone_available",
    label: "Phone Available",
    icon: Phone,
    color: "bg-green-50 text-green-600",
    dataKey: "phone_available",
    accent: true,
    accentColor: "border-l-4 border-l-green-500",
  },
  {
    key: "phone_missing",
    label: "Phone Missing",
    icon: PhoneOff,
    color: "bg-orange-50 text-orange-600",
    dataKey: "phone_missing",
    accent: true,
    accentColor: "border-l-4 border-l-orange-500",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
}

export default function SummaryCards({ data, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="bg-white rounded-card p-5 shadow-soft border border-border">
            <Skeleton className="w-8 h-8 rounded-lg mb-3" />
            <Skeleton className="w-20 h-8 mb-2" />
            <Skeleton className="w-24 h-4" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
    >
      {cards.map((card) => {
        const value = card.formatter
          ? card.formatter(data?.[card.dataKey])
          : data?.[card.dataKey] ?? 0
        const Icon = card.icon

        return (
          <motion.div
            key={card.key}
            variants={cardVariants}
            whileHover={{ y: -4, boxShadow: "0 10px 15px -3px rgba(0,0,0,0.05)" }}
            className={`bg-white rounded-card p-5 shadow-soft border border-border transition-all duration-300 ${card.accentColor || ""}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-text mb-1">
              {typeof value === "number" ? value.toLocaleString() : value}
            </div>
            <div className="text-sm text-gray-500 font-medium">{card.label}</div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
