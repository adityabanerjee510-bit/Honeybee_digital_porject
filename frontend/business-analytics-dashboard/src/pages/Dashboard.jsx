import { motion } from "framer-motion"
import Sidebar from "@/components/Sidebar"
import Navbar from "@/components/Navbar"
import SummaryCards from "@/components/SummaryCards"
import TopCategoryChart from "@/components/TopCategoryChart"
import CategoryPieChart from "@/components/CategoryPieChart"
import AnalyticsLineChart from "@/components/AnalyticsLineChart"
import IndiaMap from "@/components/IndiaMap"
import SourceChart from "@/components/SourceChart"
import PhoneAvailabilityChart from "@/components/PhoneAvailabilityChart"
import RecentListings from "@/components/RecentListings"
import BusinessTable from "@/components/BusinessTable"
import SearchBar from "@/components/SearchBar"
import FilterPanel from "@/components/FilterPanel"
import Pagination from "@/components/Pagination"
import ExportButton from "@/components/ExportButton"
import { useDashboard } from "@/hooks/useDashboard"
import { useListings } from "@/hooks/useListings"
import { Button } from "@/components/ui/button"
import { AlertCircle, RefreshCw } from "lucide-react"

// Simple error wrapper to catch component crashes
function SafeRender({ name, children }) {
  try {
    return children
  } catch (err) {
    console.error(`Error in ${name}:`, err)
    return (
      <div className="bg-red-50 border border-red-200 rounded-card p-4">
        <p className="text-sm font-medium text-red-800">Error loading {name}</p>
        <p className="text-xs text-red-600">{err.message}</p>
      </div>
    )
  }
}

export default function Dashboard() {
  const {
    summary,
    categoryWise,
    topCategory,
    loading: dashboardLoading,
    error: dashboardError,
    refetch: refetchDashboard,
  } = useDashboard()

  const {
    listings,
    total,
    page,
    limit,
    loading: listingsLoading,
    error: listingsError,
    searchQuery,
    filters,
    handleSearch,
    handleFilter,
    clearFilters,
    goToPage,
    refetch: refetchListings,
  } = useListings(1, 10)

  // DEBUG: Log data to console
  console.log("=== DASHBOARD DEBUG ===")
  console.log("summary:", summary)
  console.log("categoryWise:", categoryWise)
  console.log("topCategory:", topCategory)
  console.log("listings:", listings)
  console.log("listings type:", typeof listings)
  console.log("listings isArray:", Array.isArray(listings))
  console.log("listings length:", listings?.length)
  console.log("total:", total)
  console.log("=======================")

  const recentListings = Array.isArray(listings) ? listings.slice(0, 5) : []

  const categories = Array.isArray(listings) 
    ? [...new Set(listings.map((l) => l?.category).filter(Boolean))]
    : []
  const cities = Array.isArray(listings)
    ? [...new Set(listings.map((l) => l?.city).filter(Boolean))]
    : []
  const sources = Array.isArray(listings)
    ? [...new Set(listings.map((l) => l?.source).filter(Boolean))]
    : []

  const hasError = dashboardError || listingsError

  return (
    <div className="min-h-screen bg-background font-inter">
      <Sidebar activePath="/" />

      <div className="lg:ml-[240px] transition-all duration-300">
        <Navbar title="Dashboard" />

        <main className="p-4 md:p-6 space-y-6">
          {/* Error State */}
          {hasError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border border-red-200 rounded-card p-4 flex items-center gap-3"
            >
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-800">Something went wrong</p>
                <p className="text-xs text-red-600">{dashboardError || listingsError}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  refetchDashboard()
                  refetchListings()
                }}
                className="flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retry
              </Button>
            </motion.div>
          )}

          {/* Section 1: Summary Cards */}
          <SafeRender name="SummaryCards">
            <SummaryCards data={summary} loading={dashboardLoading} />
          </SafeRender>

          {/* Section 2: Analytics Charts */}
          <SafeRender name="Charts">
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <TopCategoryChart data={topCategory} loading={dashboardLoading} />
              <CategoryPieChart data={categoryWise} loading={dashboardLoading} />
              <AnalyticsLineChart data={categoryWise} loading={dashboardLoading} />
            </section>
          </SafeRender>

          {/* Section 3: India Map */}
          <SafeRender name="IndiaMap">
            <IndiaMap listings={listings} loading={listingsLoading} />
          </SafeRender>

          {/* Section 4: Source & Phone Analytics */}
          <SafeRender name="SourcePhoneCharts">
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SourceChart data={summary} loading={dashboardLoading} />
              <PhoneAvailabilityChart data={summary} loading={dashboardLoading} />
            </section>
          </SafeRender>

          {/* Section 5: Recent Listings */}
          <SafeRender name="RecentListings">
            <RecentListings data={recentListings} loading={listingsLoading} />
          </SafeRender>

          {/* Section 6-9: Full Listings Table */}
          <SafeRender name="TableSection">
            <section className="space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-gray-text">All Listings</h2>
                <ExportButton />
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <SearchBar
                  value={searchQuery}
                  onSearch={handleSearch}
                  onClear={() => handleSearch("")}
                />
                <FilterPanel
                  filters={filters}
                  onFilter={handleFilter}
                  onClear={clearFilters}
                  categories={categories}
                  cities={cities}
                  sources={sources}
                />
              </div>

              <BusinessTable data={listings} loading={listingsLoading} />

              <Pagination
                page={page}
                total={total}
                limit={limit}
                onPageChange={goToPage}
              />
            </section>
          </SafeRender>
        </main>
      </div>
    </div>
  )
}