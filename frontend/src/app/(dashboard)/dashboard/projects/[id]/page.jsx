'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Edit2, Plus, Calendar, Clock, ArrowLeft } from 'lucide-react';
import { useProjects } from '@/hooks/useProjects';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { PageLoader } from '@/components/ui/Spinner';
import { formatDate } from '@/lib/utils';
// We haven't created TaskCard yet, but we will in Phase 11
// import TaskCard from '@/components/tasks/TaskCard';

export default function ProjectDetailsPage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  const { project, loading, fetchProjectById } = useProjects();

  useEffect(() => {
    fetchProjectById(id);
  }, [id, fetchProjectById]);

  if (loading || !project) {
    return <PageLoader />;
  }

  return (
    <>
      <div className="mb-6">
        <Link 
          href="/dashboard/projects"
          className="inline-flex items-center text-sm font-medium text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Projects
        </Link>
      </div>

      <PageHeader 
        title={project.name}
        description={project.description || 'No description provided.'}
      >
        <Link href={`/dashboard/projects/${id}/edit`}>
          <Button variant="secondary">
            <Edit2 className="h-4 w-4 mr-2" />
            Edit Project
          </Button>
        </Link>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Tasks */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Project Tasks</h2>
            <Link href={`/dashboard/tasks/new?projectId=${id}`}>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Add Task
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {project.tasks && project.tasks.length > 0 ? (
              project.tasks.map(task => (
                <div key={task.id} className="glass-panel p-4 rounded-xl flex items-start justify-between group">
                  <div>
                    <h4 className="font-medium text-white group-hover:text-violet-400 transition-colors">
                      <Link href={`/dashboard/tasks/${task.id}`}>{task.name}</Link>
                    </h4>
                    <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                      <span>Created {formatDate(task.createdAt)}</span>
                      {task.dueDate && (
                        <>
                          <span>•</span>
                          <span className="text-amber-500/70 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Due {formatDate(task.dueDate)}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge type="priority" value={task.priority} />
                    <Badge type="status" value={task.status} />
                  </div>
                </div>
              ))
            ) : (
              <div className="glass-panel p-8 text-center rounded-2xl">
                <p className="text-gray-400">No tasks created for this project yet.</p>
                <Link href={`/dashboard/tasks/new?projectId=${id}`} className="mt-4 inline-block">
                  <Button variant="secondary" size="sm">Create Task</Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar - Project Meta */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="font-semibold text-white mb-4">Project Details</h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Status</p>
                <Badge type="status" value={project.status} />
              </div>

              {project.startDate && (
                <div>
                  <p className="text-sm text-gray-500 mb-1">Start Date</p>
                  <p className="flex items-center text-white text-sm">
                    <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                    {formatDate(project.startDate)}
                  </p>
                </div>
              )}

              {project.endDate && (
                <div>
                  <p className="text-sm text-gray-500 mb-1">Due Date</p>
                  <p className="flex items-center text-white text-sm">
                    <Clock className="h-4 w-4 mr-2 text-amber-500" />
                    {formatDate(project.endDate)}
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-white/5">
                <p className="text-sm text-gray-500 mb-1">Created At</p>
                <p className="text-sm text-white">{formatDate(project.createdAt)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
