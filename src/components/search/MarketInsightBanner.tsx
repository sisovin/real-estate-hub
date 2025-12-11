'use client';

import { TrendingUp, TrendingDown, Home, Clock } from 'lucide-react';
import { MarketInsight } from '@/types/property';

interface MarketInsightBannerProps {
  insights: MarketInsight;
  location: string;
}

export function MarketInsightBanner({ insights, location }: MarketInsightBannerProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const isPositiveTrend = insights.priceChange > 0;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-fraunces font-bold text-charcoal">
          Market Insights: {location}
        </h3>
        <div
          className={`flex items-center gap-1 text-sm font-space-grotesk font-semibold ${
            isPositiveTrend ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {isPositiveTrend ? (
            <TrendingUp className="h-4 w-4" />
          ) : (
            <TrendingDown className="h-4 w-4" />
          )}
          {Math.abs(insights.priceChange)}%
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Home className="h-4 w-4" />
            <span className="text-xs font-space-grotesk font-medium uppercase tracking-wide">
              Median Price
            </span>
          </div>
          <p className="text-2xl font-fraunces font-bold text-charcoal">
            {formatPrice(insights.medianPrice)}
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span className="text-xs font-space-grotesk font-medium uppercase tracking-wide">
              Avg. Days on Market
            </span>
          </div>
          <p className="text-2xl font-fraunces font-bold text-charcoal">
            {insights.averageDaysOnMarket}
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Home className="h-4 w-4" />
            <span className="text-xs font-space-grotesk font-medium uppercase tracking-wide">
              Total Listings
            </span>
          </div>
          <p className="text-2xl font-fraunces font-bold text-charcoal">
            {insights.totalListings}
          </p>
        </div>
      </div>
    </div>
  );
}
