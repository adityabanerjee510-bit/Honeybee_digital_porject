import { useState, useEffect, useCallback } from "react"
import { getListings, searchListings, filterListings } from "@/services/api"

export function useListings(initialPage = 1, initialLimit = 10) {
  const [listings, setListings] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(initialPage)
  const [limit, setLimit] = useState(initialLimit)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({ category: "", city: "", source: "" })

  const fetchListings = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      let response
      if (searchQuery) {
        response = await searchListings(searchQuery, page, limit)
      } else if (filters.category || filters.city || filters.source) {
        response = await filterListings(filters, page, limit)
      } else {
        response = await getListings(page, limit)
      }
      
      console.log("API response:", response.data)
      
      // Handle wrapped response: { total, page, data: [...] }
      const responseData = response.data
      const items = responseData.data || responseData || []
      const totalCount = responseData.total || 0
      
      setListings(Array.isArray(items) ? items : [])
      setTotal(totalCount)
    } catch (err) {
      setError(err.message || "Failed to fetch listings")
      console.error("Listings fetch error:", err)
    } finally {
      setLoading(false)
    }
  }, [page, limit, searchQuery, filters])

  useEffect(() => {
    fetchListings()
  }, [fetchListings])

  const handleSearch = (query) => {
    setSearchQuery(query)
    setPage(1)
  }

  const handleFilter = (newFilters) => {
    setFilters(newFilters)
    setPage(1)
  }

  const clearFilters = () => {
    setSearchQuery("")
    setFilters({ category: "", city: "", source: "" })
    setPage(1)
  }

  const goToPage = (newPage) => {
    setPage(newPage)
  }

  return {
    listings,
    total,
    page,
    limit,
    loading,
    error,
    searchQuery,
    filters,
    handleSearch,
    handleFilter,
    clearFilters,
    goToPage,
    refetch: fetchListings,
  }
}