'use client';

import { NewsItem } from '../data';
import { formatDate, cn } from '../utils';

type CardProps = {
  item: NewsItem;
  isExpanded?: boolean;
  onToggle?: (id: string) => void;
};

export default function Card({ item, isExpanded, onToggle }: CardProps) {
  const statusColors: Record<string, string> = {
    'Confirmed': 'bg-green-100 text-green-800',
    'Record high': 'bg-red-100 text-red-800',
    'Alarming': 'bg-yellow-100 text-yellow-800',
    'Reported': 'bg-blue-100 text-blue-800',
    'Steady': 'bg-gray-100 text-gray-800',
    'Critical': 'bg-orange-100 text-orange-800',
    'Trending': 'bg-purple-100 text-purple-800',
    'Ongoing debate': 'bg-indigo-100 text-indigo-800',
  };

  return (
    <div
      className={cn(
        'bg-white rounded-lg shadow-md p-4 border border-gray-200 hover:shadow-lg transition-shadow duration-200',
        isExpanded ? 'row-span-2' : ''
      )}
      onClick={() => onToggle?.(item.id)}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-sm font-semibold text-gray-900 leading-tight flex-1">{item.headline}</h3>
        {item.status && (
          <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full ml-2', statusColors[item.status] || 'bg-gray-100')}>
            {item.status}
          </span>
        )}
      </div>
      <p className="text-xs text-gray-600 mb-3 line-clamp-3">{item.body}</p>
      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>{formatDate(item.date)}</span>
        <span className="truncate ml-2 max-w-[120px]">{item.source}</span>
      </div>
      {item.stat && (
        <div className="mt-2 text-xs font-medium text-gray-700 bg-gray-50 rounded px-2 py-1 inline-block">
          {item.stat}
        </div>
      )}
    </div>
  );
}
