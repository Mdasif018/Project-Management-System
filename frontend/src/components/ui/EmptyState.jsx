'use client';

import { FolderOpen, CheckSquare, BarChart2 } from 'lucide-react';

export default function EmptyState({ title, description, action, type = 'default' }) {
  const icons = {
    projects: <FolderOpen className="h-12 w-12 text-violet-500 mb-4" />,
    tasks: <CheckSquare className="h-12 w-12 text-indigo-500 mb-4" />,
    dashboard: <BarChart2 className="h-12 w-12 text-emerald-500 mb-4" />,
    default: <FolderOpen className="h-12 w-12 text-gray-500 mb-4" />,
  };

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-white/10 bg-white/5">
      <div className="bg-white/5 p-4 rounded-full mb-4 ring-1 ring-white/10">
        {icons[type]}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400 mb-6 max-w-sm">{description}</p>
      {action}
    </div>
  );
}
