'use client';

import Link from 'next/link';
import { Calendar, CheckSquare, Clock, MoreVertical, Edit2, Trash2, ArrowRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import Badge from '@/components/ui/Badge';

export default function ProjectCard({ project, onDelete }) {
  return (
    <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-violet-500/10 hover:shadow-xl group flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-white tracking-tight group-hover:text-violet-400 transition-colors">
            {project.name}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <Badge type="status" value={project.status} />
          </div>
        </div>
        
        {/* Simple actions menu */}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link href={`/dashboard/projects/${project.id}/edit`} className="p-2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
            <Edit2 className="h-4 w-4" />
          </Link>
          <button onClick={() => onDelete(project.id)} className="p-2 text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-colors cursor-pointer">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <p className="text-gray-400 text-sm line-clamp-2 mb-6 flex-1">
        {project.description || 'No description provided.'}
      </p>

      <div className="space-y-3 mb-6">
        {/* Dates */}
        <div className="flex items-center text-xs text-gray-500 gap-4">
          {project.startDate && (
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span>Start: {formatDate(project.startDate)}</span>
            </div>
          )}
          {project.endDate && (
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-amber-500/70" />
              <span>Due: {formatDate(project.endDate)}</span>
            </div>
          )}
        </div>

        {/* Task Progress Bar */}
        {project.taskStats && (
          <div className="pt-2 border-t border-white/5">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-gray-400 flex items-center gap-1">
                <CheckSquare className="h-3.5 w-3.5" />
                Tasks
              </span>
              <span className="text-white font-medium">
                {project.taskStats.completed}/{project.taskStats.total}
              </span>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-500"
                style={{ width: `${project.taskStats.total > 0 ? (project.taskStats.completed / project.taskStats.total) * 100 : 0}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <Link 
        href={`/dashboard/projects/${project.id}`}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-colors mt-auto"
      >
        View Details
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
