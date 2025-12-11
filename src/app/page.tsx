'use client';

import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { HeroSearchBar } from '@/components/search/HeroSearchBar';
import { FilterSidebar } from '@/components/search/FilterSidebar';
import { PropertyGrid } from '@/components/property/PropertyGrid';
import { MapPanel } from '@/components/map/MapPanel';
import { MarketInsightBanner } from '@/components/search/MarketInsightBanner';
import { ViewToggle, ViewMode } from '@/components/search/ViewToggle';
import { SortControl, SortOption } from '@/components/search/SortControl';
import { Button } from '@/components/ui/button';
import { PropertyFilter } from '@/types/property';
import { mockProperties, mockMarketInsights } from '@/lib/mock-data';
import { useToast } from '@/components/ui/use-toast';

export default function Page() {
  const [filters, setFilters] = useState<PropertyFilter>({
    priceRange: [0, 5000000],
    beds: null,
    baths: null,
    propertyTypes: [],
    listingType: 'all',
  });
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortOption, setSortOption] = useState<SortOption>('relevance');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchLocation, setSearchLocation] = useState('San Francisco, CA');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  // Filter properties based on current filters
  const filteredProperties = mockProperties.filter((property) => {
    // Price filter
    if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1]) {
      return false;
    }

    // Beds filter
    if (filters.beds !== null && property.beds < filters.beds) {
      return false;
    }

    // Baths filter
    if (filters.baths !== null && property.baths < filters.baths) {
      return false;
    }

    // Property type filter
    if (filters.propertyTypes.length > 0 && !filters.propertyTypes.includes(property.propertyType)) {
      return false;
    }

    // Listing type filter
    if (filters.listingType !== 'all' && property.listingType !== filters.listingType) {
      return false;
    }

    return true;
  });

  // Sort properties
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortOption) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'newest':
        return a.daysOnMarket - b.daysOnMarket;
      case 'relevance':
      default:
        return 0;
    }
  });

  const handleSearch = (location: string) => {
    setSearchLocation(location);
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: 'Search updated',
        description: `Showing properties in ${location}`,
      });
    }, 800);
  };

  const handleUseLocation = () => {
    toast({
      title: 'Getting your location...',
      description: 'This feature would use geolocation API in production',
    });
  };

  const handlePropertyClick = (id: string) => {
    toast({
      title: 'Property details',
      description: 'This would navigate to the property detail page',
    });
  };

  const handlePropertySave = (id: string) => {
    toast({
      title: 'Property saved',
      description: 'Added to your saved properties',
    });
  };

  return (
    <div className="min-h-screen bg-background noise-texture">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-secondary to-background pt-12 pb-20 px-4">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Title */}
          <div className="text-center space-y-4 animate-in fade-in zoom-in-95 duration-400">
            <h1 className="text-6xl md:text-7xl font-fraunces font-black text-charcoal leading-tight">
              Find Your Perfect Home
            </h1>
            <p className="text-xl font-inter text-muted-foreground max-w-2xl mx-auto">
              Discover exceptional properties in the most desirable neighborhoods
            </p>
          </div>

          {/* Search Bar */}
          <HeroSearchBar onSearch={handleSearch} onUseLocation={handleUseLocation} />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1800px] mx-auto px-4 py-8">
        {/* Market Insights */}
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-300 delay-200">
          <MarketInsightBanner insights={mockMarketInsights} location={searchLocation} />
        </div>

        {/* Controls Bar */}
        <div className="flex items-center justify-between mb-8 animate-in fade-in slide-in-from-bottom-4 duration-300 delay-300">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="font-space-grotesk font-semibold lg:hidden"
            >
              <SlidersHorizontal className="h-5 w-5 mr-2" />
              Filters
            </Button>
            <p className="text-sm font-space-grotesk text-muted-foreground">
              <span className="font-semibold text-charcoal">{sortedProperties.length}</span> properties found
            </p>
          </div>

          <div className="flex items-center gap-4">
            <SortControl currentSort={sortOption} onSortChange={setSortOption} />
            <ViewToggle currentView={viewMode} onViewChange={setViewMode} />
          </div>
        </div>

        {/* Main Layout */}
        <div className="flex gap-8">
          {/* Filter Sidebar - Desktop */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-8">
              <FilterSidebar
                filters={filters}
                onFiltersChange={setFilters}
                isOpen={true}
                onClose={() => {}}
              />
            </div>
          </div>

          {/* Filter Sidebar - Mobile */}
          {isFilterOpen && (
            <div className="lg:hidden">
              <FilterSidebar
                filters={filters}
                onFiltersChange={setFilters}
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
              />
            </div>
          )}

          {/* Content Area */}
          <div className="flex-1 min-w-0">
            {viewMode === 'grid' && (
              <PropertyGrid
                properties={sortedProperties}
                onPropertyClick={handlePropertyClick}
                onPropertySave={handlePropertySave}
                loading={loading}
              />
            )}

            {viewMode === 'list' && (
              <div className="space-y-4">
                {sortedProperties.map((property, index) => (
                  <div
                    key={property.id}
                    className="animate-in fade-in slide-in-from-bottom-4 duration-300"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <div className="bg-white rounded-lg shadow-lg p-6 flex gap-6 hover:shadow-xl transition-shadow cursor-pointer">
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-64 h-48 object-cover rounded-lg"
                      />
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-3xl font-fraunces font-bold text-charcoal">
                              ${(property.price / 1000).toFixed(0)}K
                            </h3>
                            <h4 className="text-xl font-space-grotesk font-semibold mt-2">
                              {property.title}
                            </h4>
                            <p className="text-sm text-muted-foreground font-inter">
                              {property.address}, {property.city}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 text-sm font-space-grotesk">
                          <span>{property.beds} beds</span>
                          <span>{property.baths} baths</span>
                          <span>{property.sqft.toLocaleString()} sqft</span>
                        </div>
                        <p className="text-sm font-inter text-muted-foreground line-clamp-2">
                          {property.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {viewMode === 'map' && (
              <div className="h-[800px]">
                <MapPanel
                  properties={sortedProperties}
                  onPropertyClick={handlePropertyClick}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
