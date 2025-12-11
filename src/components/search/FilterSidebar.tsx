'use client';

import { useState } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { PropertyFilter } from '@/types/property';

interface FilterSidebarProps {
  filters: PropertyFilter;
  onFiltersChange: (filters: PropertyFilter) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function FilterSidebar({ filters, onFiltersChange, isOpen, onClose }: FilterSidebarProps) {
  const propertyTypeOptions = ['house', 'apartment', 'condo', 'townhouse', 'land'];
  const bedOptions = [1, 2, 3, 4, 5];
  const bathOptions = [1, 1.5, 2, 2.5, 3, 3.5, 4];

  const togglePropertyType = (type: string) => {
    const newTypes = filters.propertyTypes.includes(type)
      ? filters.propertyTypes.filter((t) => t !== type)
      : [...filters.propertyTypes, type];
    onFiltersChange({ ...filters, propertyTypes: newTypes });
  };

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)}M`;
    }
    return `$${(price / 1000).toFixed(0)}K`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 left-0 w-80 bg-white shadow-2xl z-40 overflow-y-auto animate-in slide-in-from-left duration-300 lg:relative lg:shadow-lg">
      <div className="sticky top-0 bg-white border-b border-border p-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-fraunces font-bold">Filters</h2>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="lg:hidden">
          <X className="h-5 w-5" />
        </Button>
      </div>

      <div className="p-6 space-y-8">
        {/* Listing Type */}
        <div className="space-y-3">
          <Label className="text-sm font-space-grotesk font-semibold uppercase tracking-wide">
            Listing Type
          </Label>
          <div className="flex gap-2">
            {['sale', 'rent', 'all'].map((type) => (
              <Badge
                key={type}
                variant={filters.listingType === type ? 'default' : 'outline'}
                className="cursor-pointer px-4 py-2 capitalize hover:scale-98 transition-transform"
                onClick={() => onFiltersChange({ ...filters, listingType: type as any })}
              >
                {type === 'all' ? 'All' : `For ${type}`}
              </Badge>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-4">
          <Label className="text-sm font-space-grotesk font-semibold uppercase tracking-wide">
            Price Range
          </Label>
          <div className="px-2">
            <Slider
              min={0}
              max={5000000}
              step={50000}
              value={filters.priceRange}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, priceRange: value as [number, number] })
              }
              className="mb-4"
            />
          </div>
          <div className="flex justify-between text-sm font-space-grotesk font-medium">
            <span>{formatPrice(filters.priceRange[0])}</span>
            <span>{formatPrice(filters.priceRange[1])}</span>
          </div>
        </div>

        {/* Bedrooms */}
        <div className="space-y-3">
          <Label className="text-sm font-space-grotesk font-semibold uppercase tracking-wide">
            Bedrooms
          </Label>
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={filters.beds === null ? 'default' : 'outline'}
              className="cursor-pointer px-4 py-2 hover:scale-98 transition-transform"
              onClick={() => onFiltersChange({ ...filters, beds: null })}
            >
              Any
            </Badge>
            {bedOptions.map((bed) => (
              <Badge
                key={bed}
                variant={filters.beds === bed ? 'default' : 'outline'}
                className="cursor-pointer px-4 py-2 hover:scale-98 transition-transform"
                onClick={() => onFiltersChange({ ...filters, beds: bed })}
              >
                {bed}+
              </Badge>
            ))}
          </div>
        </div>

        {/* Bathrooms */}
        <div className="space-y-3">
          <Label className="text-sm font-space-grotesk font-semibold uppercase tracking-wide">
            Bathrooms
          </Label>
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={filters.baths === null ? 'default' : 'outline'}
              className="cursor-pointer px-4 py-2 hover:scale-98 transition-transform"
              onClick={() => onFiltersChange({ ...filters, baths: null })}
            >
              Any
            </Badge>
            {bathOptions.map((bath) => (
              <Badge
                key={bath}
                variant={filters.baths === bath ? 'default' : 'outline'}
                className="cursor-pointer px-4 py-2 hover:scale-98 transition-transform"
                onClick={() => onFiltersChange({ ...filters, baths: bath })}
              >
                {bath}+
              </Badge>
            ))}
          </div>
        </div>

        {/* Property Type */}
        <div className="space-y-3">
          <Label className="text-sm font-space-grotesk font-semibold uppercase tracking-wide">
            Property Type
          </Label>
          <div className="flex flex-wrap gap-2">
            {propertyTypeOptions.map((type) => (
              <Badge
                key={type}
                variant={filters.propertyTypes.includes(type) ? 'default' : 'outline'}
                className="cursor-pointer px-4 py-2 capitalize hover:scale-98 transition-transform"
                onClick={() => togglePropertyType(type)}
              >
                {type}
              </Badge>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 space-y-2">
          <Button
            className="w-full font-space-grotesk font-semibold"
            onClick={() => {
              // Apply filters (already applied in real-time)
              onClose();
            }}
          >
            Apply Filters
          </Button>
          <Button
            variant="outline"
            className="w-full font-space-grotesk font-semibold"
            onClick={() => {
              onFiltersChange({
                priceRange: [0, 5000000],
                beds: null,
                baths: null,
                propertyTypes: [],
                listingType: 'all',
              });
            }}
          >
            Reset All
          </Button>
        </div>
      </div>
    </div>
  );
}
