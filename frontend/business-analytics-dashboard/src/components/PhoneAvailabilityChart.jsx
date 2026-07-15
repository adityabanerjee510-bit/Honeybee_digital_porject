import { motion } from "framer-motion"
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { Skeleton } from "@/components/ui/skeleton"

const COLORS = ["#22C55E", "#F59E0B"]

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-lg shadow-lg border border-border px-3 py-2 text-sm">
        <p className="font-semibold text-gray-text">{payload[0].name}</p>
        <p className="text-primary font-medium">{payload[0].value} businesses</p>
      </div>
    )
  }
  return null
}

const CustomLegend = ({ payload }) => {
  return (
    <div className="flex gap-4 justify-center mt-2">
      {payload?.map((entry, index) => (
        <div key={index} className="flex items-center gap-1.5 text-xs text-gray-600">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span>{entry.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function PhoneAvailabilityChart({ data, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-card p-5 shadow-soft border border-border h-[280px]">
        <Skeleton className="w-40 h-5 mb-4" />
        <Skeleton className="w-full h-[220px] rounded-full mx-auto" />
      </div>
    )
  }

  const available = data?.phone_available || 520
  const missing = data?.phone_missing || 30

  const chartData = [
    { name: "Available", value: available },
    { name: "Missing", value: missing },
  ]

  const total = available + missing
  const availablePercent = ((available / total) * 100).toFixed(1)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white rounded-card p-5 shadow-soft border border-border h-[280px]"
    >
      <h3 className="text-sm font-semibold text-gray-text mb-2">Phone Availability</h3>
      <div className="flex items-center justify-center h-[200px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={4}
              dataKey="value"
              animationBegin={0}
              animationDuration={1000}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute flex flex-col items-center pointer-events-none">
          <span className="text-xl font-bold text-gray-text">{availablePercent}%</span>
          <span className="text-xs text-gray-500">Available</span>
        </div>
      </div>
    </motion.div>
  )
}
