'use client';

import { useState } from 'react';
import { Heart, Bed, Bath, Maximize } from 'lucide-react';
import { Property } from '@/types/property';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface PropertyCardProps {
  property: Property;
  onSave?: (id: string) => void;
  onClick?: (id: string) => void;
  featured?: boolean;
}

export function PropertyCard({ property, onSave, onClick, featured = false }: PropertyCardProps) {
  const [isSaved, setIsSaved] = useState(property.saved || false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
    onSave?.(property.id);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div
      onClick={() => onClick?.(property.id)}
      className={`group relative bg-white rounded-lg overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.08),0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-200 cursor-pointer ${
        featured ? 'col-span-2 row-span-2' : ''
      }`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${featured ? 'h-96' : 'h-64'}`}>
        {!imageLoaded && (
          <div className="absolute inset-0 bg-secondary animate-pulse" />
        )}
        <img
          src={property.images[0]}
          alt={property.title}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover group-hover:brightness-105 transition-all duration-200 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        
        {/* Save Button */}
        <Button
          size="icon"
          variant="secondary"
          onClick={handleSave}
          className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg"
        >
          <Heart
            className={`h-5 w-5 transition-colors ${
              isSaved ? 'fill-primary text-primary' : 'text-charcoal'
            }`}
          />
        </Button>

        {/* Featured Badge */}
        {property.isFeatured && (
          <Badge className="absolute top-4 left-4 bg-primary text-white font-space-grotesk font-semibold">
            Featured
          </Badge>
        )}

        {/* Days on Market */}
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-space-grotesk font-medium">
          {property.daysOnMarket} days on market
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-3">
        {/* Price */}
        <div className="flex items-baseline justify-between">
          <h3 className="text-3xl font-fraunces font-bold text-charcoal">
            {formatPrice(property.price)}
          </h3>
          <span className="text-sm font-space-grotesk text-muted-foreground capitalize">
            For {property.listingType}
          </span>
        </div>

        {/* Title */}
        <h4 className="text-xl font-space-grotesk font-semibold text-charcoal line-clamp-1">
          {property.title}
        </h4>

        {/* Address */}
        <p className="text-sm font-inter text-muted-foreground line-clamp-1">
          {property.address}, {property.city}, {property.state} {property.zipCode}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 pt-2">
          <div className="flex items-center gap-1.5 text-sm font-space-grotesk font-medium">
            <Bed className="h-4 w-4 text-muted-foreground" />
            <span>{property.beds} beds</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-space-grotesk font-medium">
            <Bath className="h-4 w-4 text-muted-foreground" />
            <span>{property.baths} baths</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-space-grotesk font-medium">
            <Maximize className="h-4 w-4 text-muted-foreground" />
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>

        {/* Property Type */}
        <Badge variant="outline" className="capitalize font-space-grotesk">
          {property.propertyType}
        </Badge>
      </div>
    </div>
  );
}
