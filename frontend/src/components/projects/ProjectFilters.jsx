'use client';

import { Search, Filter } from 'lucide-react';

export default function ProjectFilters({ filters, onFilterChange }) {
  const handleSearch = (e) => {
    onFilterChange({ ...filters, search: e.target.value, page: 1 });
  };

  const handleStatusChange = (e) => {
    onFilterChange({ ...filters, status: e.target.value === 'ALL' ? undefined : e.target.value, page: 1 });
  };

  const handleSortChange = (e) => {
    onFilterChange({ ...filters, sortBy: e.target.value, page: 1 });
  };

  return (
    <div className="glass-card p-4 rounded-2xl mb-8 flex flex-col md:flex-row gap-4 items-center">
      <div className="relative flex-1 w-full">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
          placeholder="Search projects..."
          value={filters.search || ''}
          onChange={handleSearch}
        />
      </div>

      <div className="flex gap-4 w-full md:w-auto">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter className="h-4 w-4 text-gray-400" />
          </div>
          <select
            value={filters.status || 'ALL'}
            onChange={handleStatusChange}
            className="pl-9 pr-8 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 appearance-none h-full"
          >
            <option value="ALL" className="bg-gray-900">All Status</option>
            <option value="NOT_STARTED" className="bg-gray-900">Not Started</option>
            <option value="IN_PROGRESS" className="bg-gray-900">In Progress</option>
            <option value="COMPLETED" className="bg-gray-900">Completed</option>
          </select>
        </div>

        <select
          value={filters.sortBy || 'createdAt'}
          onChange={handleSortChange}
          className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 appearance-none"
        >
          <option value="createdAt" className="bg-gray-900">Newest First</option>
          <option value="name" className="bg-gray-900">Name</option>
          <option value="endDate" className="bg-gray-900">Due Date</option>
        </select>
      </div>
    </div>
  );
}
