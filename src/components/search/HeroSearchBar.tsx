'use client';

import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface HeroSearchBarProps {
  onSearch: (location: string) => void;
  onUseLocation: () => void;
}

export function HeroSearchBar({ onSearch, onUseLocation }: HeroSearchBarProps) {
  const [searchValue, setSearchValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = [
    'San Francisco, CA',
    'Oakland, CA',
    'Berkeley, CA',
    'Palo Alto, CA',
  ];

  const handleSearch = (location: string) => {
    setSearchValue(location);
    setShowSuggestions(false);
    onSearch(location);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto animate-in fade-in zoom-in-95 duration-400">
      <div className="relative">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground">
          <Search className="h-6 w-6" />
        </div>
        <Input
          type="text"
          placeholder="Search by city, neighborhood, or address..."
          value={searchValue}
          onChange={(e) => {
            setSearchValue(e.target.value);
            setShowSuggestions(e.target.value.length > 0);
          }}
          onFocus={() => setShowSuggestions(searchValue.length > 0)}
          className="h-20 pl-16 pr-48 text-xl font-space-grotesk bg-white shadow-lg border-0 rounded-2xl focus-visible:ring-2 focus-visible:ring-primary"
        />
        <Button
          onClick={onUseLocation}
          variant="ghost"
          size="lg"
          className="absolute right-2 top-1/2 -translate-y-1/2 h-16 px-6 font-space-grotesk font-medium hover:bg-secondary"
        >
          <MapPin className="h-5 w-5 mr-2" />
          Use my location
        </Button>
      </div>

      {showSuggestions && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-xl border border-border overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {suggestions
            .filter((s) => s.toLowerCase().includes(searchValue.toLowerCase()))
            .map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSearch(suggestion)}
                className="w-full px-6 py-4 text-left hover:bg-secondary transition-colors flex items-center gap-3 font-space-grotesk"
              >
                <MapPin className="h-4 w-4 text-muted-foreground" />
                {suggestion}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
