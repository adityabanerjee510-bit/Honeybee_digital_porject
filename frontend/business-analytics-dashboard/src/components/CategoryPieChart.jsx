import { motion } from "framer-motion"
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { Skeleton } from "@/components/ui/skeleton"

const COLORS = ["#2563EB", "#3B82F6", "#60A5FA", "#93C5FD", "#BFDBFE", "#DBEAFE", "#E0E7FF", "#818CF8", "#A5B4FC", "#C7D2FE"]

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-lg shadow-lg border border-border px-3 py-2 text-sm">
        <p className="font-semibold text-gray-text">{payload[0].name}</p>
        <p className="text-primary font-medium">{payload[0].value} listings</p>
      </div>
    )
  }
  return null
}

const CustomLegend = ({ payload }) => {
  // Show top 8 only, with a "+X more" indicator
  const visible = payload?.slice(0, 8) || []
  const remaining = (payload?.length || 0) - visible.length

  return (
    <div className="flex flex-col gap-1 mt-1 max-h-[80px] overflow-y-auto">
      <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center">
        {visible.map((entry, index) => (
          <div key={index} className="flex items-center gap-1 text-xs text-gray-600">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
            <span className="truncate max-w-[70px]">{entry.value}</span>
          </div>
        ))}
      </div>
      {remaining > 0 && (
        <p className="text-xs text-gray-400 text-center">+{remaining} more</p>
      )}
    </div>
  )
}

export default function CategoryPieChart({ data, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-card p-5 shadow-soft border border-border h-[320px]">
        <Skeleton className="w-40 h-5 mb-4" />
        <Skeleton className="w-full h-[260px] rounded-full mx-auto" />
      </div>
    )
  }

  const chartData = data?.map((item) => ({
    name: item.category || item.name || "Unknown",
    value: item.count || item.value || 0,
  })) || []

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-card p-5 shadow-soft border border-border h-[320px]"
    >
      <h3 className="text-sm font-semibold text-gray-text mb-2">Category Distribution</h3>
      <ResponsiveContainer width="100%" height="80%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="45%"
            innerRadius={50}
            outerRadius={75}
            paddingAngle={3}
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
    </motion.div>
  )
}