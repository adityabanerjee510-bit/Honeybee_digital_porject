import { motion } from "framer-motion"
import { Search, Calendar, Bell, User } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function Navbar({ title = "Dashboard", onSearch }) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-30 h-16 bg-white/80 backdrop-blur-md border-b border-border flex items-center justify-between px-6"
    >
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold text-gray-text">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search business..."
            className="w-64 pl-9 bg-gray-50 border-0 focus:bg-white"
            onChange={(e) => onSearch?.(e.target.value)}
          />
        </div>

        {/* Date Range Picker (UI Only) */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-white text-sm text-gray-600 cursor-pointer hover:bg-gray-50 transition-colors">
          <Calendar className="w-4 h-4" />
          <span>Last 30 days</span>
        </div>

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <Bell className="w-4 h-4 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </motion.button>

        {/* User Avatar */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center"
        >
          <User className="w-4 h-4 text-primary" />
        </motion.button>
      </div>
    </motion.header>
  )
}
