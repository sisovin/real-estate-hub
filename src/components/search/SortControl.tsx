'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export type SortOption = 'price-asc' | 'price-desc' | 'newest' | 'relevance';

interface SortControlProps {
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export function SortControl({ currentSort, onSortChange }: SortControlProps) {
  return (
    <Select value={currentSort} onValueChange={(value) => onSortChange(value as SortOption)}>
      <SelectTrigger className="w-48 bg-white shadow-md font-space-grotesk">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="relevance" className="font-space-grotesk">
          Most Relevant
        </SelectItem>
        <SelectItem value="newest" className="font-space-grotesk">
          Newest First
        </SelectItem>
        <SelectItem value="price-asc" className="font-space-grotesk">
          Price: Low to High
        </SelectItem>
        <SelectItem value="price-desc" className="font-space-grotesk">
          Price: High to Low
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
