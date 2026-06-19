'use client';

import Link from 'next/link';
import { Clock, CheckSquare, Edit2, Trash2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import Badge from '@/components/ui/Badge';

export default function TaskCard({ task, onDelete, onComplete }) {
  const isCompleted = task.status === 'COMPLETED';

  return (
    <div className={`glass-card rounded-2xl p-5 transition-all duration-300 hover:shadow-xl group border-l-4 ${
      task.priority === 'HIGH' ? 'border-l-red-500' :
      task.priority === 'MEDIUM' ? 'border-l-yellow-500' : 'border-l-slate-500'
    }`}>
      <div className="flex justify-between items-start gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={() => !isCompleted && onComplete(task.id)}
              disabled={isCompleted}
              className={`flex-shrink-0 mt-0.5 rounded focus:outline-none transition-colors ${
                isCompleted 
                  ? 'text-emerald-500 cursor-default' 
                  : 'text-gray-500 hover:text-emerald-400 cursor-pointer'
              }`}
            >
              <CheckSquare className="h-5 w-5" />
            </button>
            <h3 className={`text-base font-medium truncate tracking-tight transition-colors ${
              isCompleted ? 'text-gray-500 line-through' : 'text-white group-hover:text-violet-400'
            }`}>
              <Link href={`/dashboard/tasks/${task.id}`}>
                {task.name}
              </Link>
            </h3>
          </div>
          
          <div className="text-xs text-gray-400 ml-7 truncate">
            In project: <Link href={`/dashboard/projects/${task.projectId}`} className="hover:text-white transition-colors">{task.project?.name}</Link>
          </div>
        </div>
        
        {/* Actions menu */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <Link href={`/dashboard/tasks/${task.id}/edit`} className="p-1.5 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
            <Edit2 className="h-3.5 w-3.5" />
          </Link>
          <button onClick={() => onDelete(task.id)} className="p-1.5 text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-colors cursor-pointer">
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="pl-7">
        <p className={`text-sm line-clamp-2 mb-4 ${isCompleted ? 'text-gray-600' : 'text-gray-400'}`}>
          {task.description || 'No description provided.'}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex gap-2">
            <Badge type="status" value={task.status} />
            <Badge type="priority" value={task.priority} />
          </div>
          
          {task.dueDate && (
            <div className={`flex items-center text-xs gap-1 opacity-80 ${
              isCompleted ? 'text-gray-500' :
              new Date(task.dueDate) < new Date() ? 'text-red-400' : 'text-gray-400'
            }`}>
              <Clock className="h-3.5 w-3.5" />
              {formatDate(task.dueDate)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
