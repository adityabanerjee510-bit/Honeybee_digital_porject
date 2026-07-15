import { motion } from "framer-motion"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"
import { Skeleton } from "@/components/ui/skeleton"

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-lg shadow-lg border border-border px-3 py-2 text-sm">
        <p className="font-semibold text-gray-text">{label}</p>
        <p className="text-primary font-medium">{payload[0].value} listings</p>
      </div>
    )
  }
  return null
}

export default function AnalyticsLineChart({ data, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-card p-5 shadow-soft border border-border h-[320px]">
        <Skeleton className="w-40 h-5 mb-4" />
        <Skeleton className="w-full h-[260px]" />
      </div>
    )
  }

  const chartData = data?.map((item, index) => ({
    name: item.category || item.name || `Cat ${index + 1}`,
    value: item.count || item.value || 0,
  })) || []

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white rounded-card p-5 shadow-soft border border-border h-[320px]"
    >
      <h3 className="text-sm font-semibold text-gray-text mb-4">Listings Analytics</h3>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: "#6B7280" }}
            axisLine={false}
            tickLine={false}
            angle={-30}
            textAnchor="end"
            height={50}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#6B7280" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#2563EB"
            strokeWidth={2.5}
            fill="url(#colorValue)"
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
