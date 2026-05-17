'use client';

import { useState, useMemo } from 'react';
import { newsItems, Category } from '../lib/data';
import Card from '../lib/components/Card';
import FilterBar from '../lib/components/FilterBar';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'date' | 'category'>('date');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    let items = newsItems;
    if (activeCategory !== 'all') {
      items = items.filter(item => item.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(item =>
        item.headline.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q)
      );
    }
    if (sortOrder === 'date') {
      items = [...items].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else {
      const categoryOrder: Record<Category, number> = { us: 0, international: 1, report: 2, state: 3 };
      items = [...items].sort((a, b) => categoryOrder[a.category] - categoryOrder[b.category]);
    }
    return items;
  }, [activeCategory, searchQuery, sortOrder]);

  const handleToggle = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <main className="min-h-screen bg-gray-51 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Executions Tracker</h1>
          <p className="text-sm text-gray-600 mt-1">
            State-sanctioned executions worldwide rose to a 44-year high in 2025, according to Amnesty International.
          </p>
        </div>
        <FilterBar
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-min">
          {filteredItems.map(item => (
            <div key={item.id} className={expandedId === item.id ? 'row-span-2' : ''}>
              <Card item={item} isExpanded={expandedId === item.id} onToggle={handleToggle} />
            </div>
          ))}
        </div>
        {filteredItems.length === 0 && (
          <p className="text-center text-gray-500 mt-12">No results found. Try a different filter.</p>
        )}
      </div>
    </main>
  );
}
