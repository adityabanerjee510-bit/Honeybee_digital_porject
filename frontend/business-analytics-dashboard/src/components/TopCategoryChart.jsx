import { motion } from "framer-motion"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"
import { Skeleton } from "@/components/ui/skeleton"

const COLORS = ["#2563EB", "#3B82F6", "#60A5FA", "#93C5FD", "#BFDBFE", "#DBEAFE", "#E0E7FF", "#EEF2FF", "#F1F5F9", "#F8FAFC"]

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

export default function TopCategoryChart({ data, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-card p-5 shadow-soft border border-border h-[320px]">
        <Skeleton className="w-40 h-5 mb-4" />
        <Skeleton className="w-full h-[260px]" />
      </div>
    )
  }

  // In TopCategoryChart.jsx, limit data to 10:
const chartData = (data?.map((item) => ({
  name: item.category || item.name || "Unknown",
  value: item.count || item.value || 0,
})) || []).slice(0, 10)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-white rounded-card p-5 shadow-soft border border-border h-[320px]"
    >
      <h3 className="text-sm font-semibold text-gray-text mb-4">Top 10 Categories</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 0, right: 20, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="name"
            width={100}
            tick={{ fontSize: 11, fill: "#6B7280" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.02)" }} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={20}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
