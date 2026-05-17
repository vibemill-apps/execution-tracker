'use client';

import { Category, categories, categoryLabels } from '../data';

type FilterBarProps = {
  activeCategory: Category | 'all';
  onCategoryChange: (cat: Category | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortOrder: 'date' | 'category';
  onSortChange: (order: 'date' | 'category') => void;
};

export default function FilterBar({ activeCategory, onCategoryChange, searchQuery, onSearchChange, sortOrder, onSortChange }: FilterBarProps) {
  return (
    <div className="mb-6 space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${activeCategory === 'all' ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          onClick={() => onCategoryChange('all')}
        >
          All
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${activeCategory === cat ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            onClick={() => onCategoryChange(cat)}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Search headlines..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-1 min-w-[200px] px-3 py-1.5 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
        />
        <select
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value as 'date' | 'category')}
          className="px-3 py-1.5 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
        >
          <option value="date">Sort by Date</option>
          <option value="category">Sort by Category</option>
        </select>
      </div>
    </div>
  );
}
