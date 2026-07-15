import axios from "axios"

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000"

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Dashboard APIs
export const getDashboardSummary = () => api.get("/dashboard/summary")
export const getCategoryWise = () => api.get("/dashboard/category-wise")
export const getTopCategory = () => api.get("/dashboard/top-category")

// Listings APIs
export const getListings = (page = 1, limit = 10) =>
  api.get(`/listings?page=${page}&limit=${limit}`)

export const searchListings = (query, page = 1, limit = 10) =>
  api.get(`/listings/query?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`)

export const filterListings = (filters, page = 1, limit = 10) => {
  const params = new URLSearchParams()
  if (filters.category) params.append("category", filters.category)
  if (filters.city) params.append("city", filters.city)
  if (filters.source) params.append("source", filters.source)
  params.append("page", page)
  params.append("limit", limit)
  return api.get(`/listings/filter?${params.toString()}`)
}

// Export API
export const exportCSV = () =>
  api.get("/export/csv", { responseType: "blob" })

export default api
