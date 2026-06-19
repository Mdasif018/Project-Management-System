'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Edit2, Clock, CheckSquare, ArrowLeft, FolderKanban } from 'lucide-react';
import { useTasks } from '@/hooks/useTasks';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { PageLoader } from '@/components/ui/Spinner';
import { formatDate, formatDateTime } from '@/lib/utils';
import Modal from '@/components/ui/Modal';

export default function TaskDetailsPage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  const { task, loading, fetchTaskById, completeTask, deleteTask } = useTasks();
  const [completeLoading, setCompleteLoading] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  useEffect(() => {
    fetchTaskById(id);
  }, [id, fetchTaskById]);

  const handleComplete = async () => {
    setCompleteLoading(true);
    await completeTask(id);
    setCompleteLoading(false);
  };

  const handleDelete = async () => {
    const success = await deleteTask(id);
    if (success) {
      router.push('/dashboard/tasks');
    }
  };

  if (loading || !task) {
    return <PageLoader />;
  }

  const isCompleted = task.status === 'COMPLETED';

  return (
    <>
      <div className="mb-6">
        <Link 
          href="/dashboard/tasks"
          className="inline-flex items-center text-sm font-medium text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Tasks
        </Link>
      </div>

      <PageHeader 
        title={
          <span className={isCompleted ? 'line-through text-gray-400' : ''}>
            {task.name}
          </span>
        }
        description={`Task under ${task.project?.name}`}
      >
        <div className="flex gap-3">
          {!isCompleted && (
            <Button variant="success" onClick={handleComplete} loading={completeLoading}>
              <CheckSquare className="h-4 w-4 mr-2" />
              Mark Complete
            </Button>
          )}
          <Link href={`/dashboard/tasks/${id}/edit`}>
            <Button variant="secondary">
              <Edit2 className="h-4 w-4 mr-2" />
              Edit Task
            </Button>
          </Link>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-8 rounded-2xl min-h-[300px]">
             <h3 className="text-lg font-semibold text-white mb-4">Description</h3>
             {task.description ? (
               <div className="prose prose-invert max-w-none text-gray-300 whitespace-pre-wrap">
                 {task.description}
               </div>
             ) : (
               <p className="text-gray-500 italic">No description provided for this task.</p>
             )}
          </div>
        </div>

        {/* Sidebar Meta */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="font-semibold text-white mb-4">Task Details</h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Status</p>
                <Badge type="status" value={task.status} />
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Priority</p>
                <Badge type="priority" value={task.priority} />
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Project</p>
                <Link href={`/dashboard/projects/${task.projectId}`} className="flex items-center text-violet-400 hover:text-violet-300 transition-colors text-sm">
                  <FolderKanban className="h-4 w-4 mr-2" />
                  {task.project?.name}
                </Link>
              </div>

              {task.dueDate && (
                <div>
                  <p className="text-sm text-gray-500 mb-1">Due Date</p>
                  <p className={`flex items-center text-sm ${new Date(task.dueDate) < new Date() && !isCompleted ? 'text-red-400 font-medium' : 'text-white'}`}>
                    <Clock className="h-4 w-4 mr-2 opacity-70" />
                    {formatDate(task.dueDate)}
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-white/5 space-y-2">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Created At</p>
                  <p className="text-sm text-white">{formatDateTime(task.createdAt)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Last Updated</p>
                  <p className="text-sm text-white">{formatDateTime(task.updatedAt)}</p>
                </div>
              </div>
              
              <div className="pt-6">
                <Button variant="danger" className="w-full" onClick={() => setDeleteModalOpen(true)}>
                  Delete Task
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Task"
        onConfirm={handleDelete}
        confirmText="Delete"
        loading={loading}
      >
        <p>Are you sure you want to delete this task? This action cannot be undone.</p>
      </Modal>
    </>
  );
}
