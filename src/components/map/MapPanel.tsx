'use client';

import { useEffect, useRef, useState } from 'react';
import { Property } from '@/types/property';
import { MapPin } from 'lucide-react';

interface MapPanelProps {
  properties: Property[];
  onPropertyClick?: (id: string) => void;
  center?: [number, number];
}

export function MapPanel({ properties, onPropertyClick, center = [37.7749, -122.4194] }: MapPanelProps) {
  const [hoveredProperty, setHoveredProperty] = useState<string | null>(null);

  return (
    <div className="relative h-full bg-[hsl(30,15%,93%)] rounded-lg overflow-hidden shadow-lg animate-in slide-in-from-left-4 duration-300 delay-100">
      {/* Placeholder Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary to-muted opacity-50" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, hsl(0, 0%, 11%) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(0, 0%, 11%) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Map Markers */}
      <div className="relative h-full p-8">
        {properties.map((property, index) => {
          // Simple positioning based on index for demo
          const x = 20 + (index % 3) * 30;
          const y = 20 + Math.floor(index / 3) * 25;
          
          return (
            <div
              key={property.id}
              className="absolute cursor-pointer group"
              style={{ left: `${x}%`, top: `${y}%` }}
              onMouseEnter={() => setHoveredProperty(property.id)}
              onMouseLeave={() => setHoveredProperty(null)}
              onClick={() => onPropertyClick?.(property.id)}
            >
              {/* Marker */}
              <div className="relative">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                
                {/* Price Label */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-md whitespace-nowrap text-xs font-space-grotesk font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  ${(property.price / 1000).toFixed(0)}K
                </div>
              </div>

              {/* Mini Card on Hover */}
              {hoveredProperty === property.id && (
                <div className="absolute top-12 left-1/2 -translate-x-1/2 w-64 bg-white rounded-lg shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-full h-32 object-cover rounded-md mb-3"
                  />
                  <h4 className="font-space-grotesk font-semibold text-sm mb-1 line-clamp-1">
                    {property.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
                    {property.address}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-fraunces font-bold text-primary">
                      ${(property.price / 1000).toFixed(0)}K
                    </span>
                    <span className="text-xs font-space-grotesk text-muted-foreground">
                      {property.beds} bd • {property.baths} ba
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Map Controls Placeholder */}
      <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-2 space-y-2">
        <button className="w-8 h-8 flex items-center justify-center hover:bg-secondary rounded transition-colors text-sm font-bold">
          +
        </button>
        <button className="w-8 h-8 flex items-center justify-center hover:bg-secondary rounded transition-colors text-sm font-bold">
          −
        </button>
      </div>
    </div>
  );
}
