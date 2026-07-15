import { motion } from "framer-motion"
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts"
import { Skeleton } from "@/components/ui/skeleton"

const COLORS = ["#2563EB", "#93C5FD"]

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-lg shadow-lg border border-border px-3 py-2 text-sm">
        <p className="font-semibold text-gray-text">{payload[0].name}</p>
        <p className="text-primary font-medium">{payload[0].value}%</p>
      </div>
    )
  }
  return null
}

export default function SourceChart({ data, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-card p-5 shadow-soft border border-border h-[280px]">
        <Skeleton className="w-40 h-5 mb-4" />
        <Skeleton className="w-full h-[220px] rounded-full mx-auto" />
      </div>
    )
  }

  const sourceName = data?.Sources_Name?.source || "YellowPages"
  const chartData = [
    { name: sourceName, value: 100 },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white rounded-card p-5 shadow-soft border border-border h-[280px]"
    >
      <h3 className="text-sm font-semibold text-gray-text mb-2">Source Distribution</h3>
      <div className="flex items-center justify-center h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={0}
              dataKey="value"
              animationBegin={0}
              animationDuration={1000}
            >
              <Cell fill={COLORS[0]} stroke="none" />
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute flex flex-col items-center">
          <span className="text-lg font-bold text-gray-text">{sourceName}</span>
          <span className="text-sm text-gray-500">100%</span>
        </div>
      </div>
    </motion.div>
  )
}
