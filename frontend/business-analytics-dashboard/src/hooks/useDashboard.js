import { useState, useEffect, useCallback } from "react"
import {
  getDashboardSummary,
  getCategoryWise,
  getTopCategory,
} from "@/services/api"

export function useDashboard() {
  const [summary, setSummary] = useState(null)
  const [categoryWise, setCategoryWise] = useState(null)
  const [topCategory, setTopCategory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchDashboard = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [summaryRes, categoryRes, topRes] = await Promise.all([
        getDashboardSummary(),
        getCategoryWise(),
        getTopCategory(),
      ])
      setSummary(summaryRes.data)
      setCategoryWise(categoryRes.data)
      setTopCategory(topRes.data)
    } catch (err) {
      setError(err.message || "Failed to fetch dashboard data")
      console.error("Dashboard fetch error:", err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchDashboard()
  }, [fetchDashboard])

  return { summary, categoryWise, topCategory, loading, error, refetch: fetchDashboard }
}
