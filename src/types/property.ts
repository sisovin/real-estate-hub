export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  propertyType: 'house' | 'apartment' | 'condo' | 'townhouse' | 'land';
  listingType: 'sale' | 'rent';
  images: string[];
  description: string;
  features: string[];
  latitude: number;
  longitude: number;
  daysOnMarket: number;
  isFeatured?: boolean;
  saved?: boolean;
  agent?: {
    name: string;
    phone: string;
    email: string;
    avatar?: string;
  };
}

export interface PropertyFilter {
  priceRange: [number, number];
  beds: number | null;
  baths: number | null;
  propertyTypes: string[];
  listingType: 'sale' | 'rent' | 'all';
}

export interface SavedSearch {
  id: string;
  name: string;
  filters: PropertyFilter;
  location: string;
  notificationFrequency: 'instant' | 'daily' | 'weekly';
  createdAt: Date;
}

export interface MarketInsight {
  medianPrice: number;
  averageDaysOnMarket: number;
  priceChange: number; // percentage
  totalListings: number;
}
