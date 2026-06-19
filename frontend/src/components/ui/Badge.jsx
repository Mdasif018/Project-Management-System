'use client';

import { statusColors, priorityColors, statusLabels, priorityLabels } from '@/lib/utils';

export default function Badge({ type = 'status', value }) {
  const colors = type === 'priority' ? priorityColors : statusColors;
  const labels = type === 'priority' ? priorityLabels : statusLabels;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[value] || 'bg-gray-500/20 text-gray-300 border-gray-500/30'}`}>
      {labels[value] || value}
    </span>
  );
}
