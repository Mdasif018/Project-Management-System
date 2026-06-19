'use client';

import Link from 'next/link';
import { FolderKanban, CheckSquare, Clock } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';

export default function RecentActivity({ projects = [], tasks = [], title = "Upcoming Tasks" }) {
  if (projects.length === 0 && tasks.length === 0) {
    return (
      <EmptyState
        title="No activity yet"
        description="Create projects and tasks to see your recent activity here."
        type="dashboard"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Recent Projects */}
      <div className="glass-card rounded-2xl overflow-hidden flex flex-col">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-500/20 rounded-lg">
              <FolderKanban className="h-5 w-5 text-violet-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">Recent Projects</h3>
          </div>
          <Link href="/dashboard/projects" className="text-sm font-medium text-violet-400 hover:text-violet-300">
            View All
          </Link>
        </div>
        <div className="flex-1 p-2">
          {projects.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No projects yet</div>
          ) : (
            <ul className="divide-y divide-white/5">
              {projects.map((project) => (
                <li key={project.id}>
                  <Link href={`/dashboard/projects/${project.id}`} className="block p-4 hover:bg-white/5 rounded-xl transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-white mb-1">{project.name}</span>
                        <div className="flex items-center text-xs text-gray-400 gap-3">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatDateTime(project.createdAt)}
                          </span>
                          <span>•</span>
                          <span>{project._count?.tasks || 0} tasks</span>
                        </div>
                      </div>
                      <Badge type="status" value={project.status} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Upcoming / Recent Tasks */}
      <div className="glass-card rounded-2xl overflow-hidden flex flex-col">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 rounded-lg">
              <CheckSquare className="h-5 w-5 text-indigo-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
          </div>
          <Link href="/dashboard/tasks" className="text-sm font-medium text-indigo-400 hover:text-indigo-300">
            View All
          </Link>
        </div>
        <div className="flex-1 p-2">
          {tasks.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No tasks found</div>
          ) : (
            <ul className="divide-y divide-white/5">
              {tasks.map((task) => (
                <li key={task.id}>
                  <Link href={`/dashboard/tasks/${task.id}`} className="block p-4 hover:bg-white/5 rounded-xl transition-colors">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-sm font-medium text-white line-clamp-1 mb-1">{task.name}</span>
                        <div className="text-xs text-gray-400 mb-2">
                          {task.project?.name && <span className="mr-2">Project: <span className="text-gray-300">{task.project.name}</span></span>}
                          {task.dueDate && <span className="text-amber-400/80">Due: {formatDateTime(task.dueDate)}</span>}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge type="priority" value={task.priority} />
                          <Badge type="status" value={task.status} />
                        </div>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
