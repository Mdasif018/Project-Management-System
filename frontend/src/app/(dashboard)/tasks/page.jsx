'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useTasks } from '@/hooks/useTasks';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import TaskCard from '@/components/tasks/TaskCard';
import TaskFilters from '@/components/tasks/TaskFilters';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import { PageLoader } from '@/components/ui/Spinner';

export default function TasksPage() {
  const { tasks, loading, fetchTasks, deleteTask, completeTask } = useTasks();
  const [filters, setFilters] = useState({ page: 1, limit: 20, sortBy: 'createdAt', sortOrder: 'desc' });
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const loadTasks = useCallback(() => {
    fetchTasks(filters);
  }, [fetchTasks, filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const confirmDelete = (id) => {
    setTaskToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (taskToDelete) {
      await deleteTask(taskToDelete);
      setDeleteModalOpen(false);
      setTaskToDelete(null);
      if (tasks.length === 1 && filters.page > 1) {
        setFilters(f => ({ ...f, page: f.page - 1 }));
      } else {
        loadTasks();
      }
    }
  };

  const handleComplete = async (id) => {
    await completeTask(id);
    // Optimistic update handled by hook, but ensure list refreshes filtering if needed
    // In this case, if filtered by 'PENDING', completing it should remove it from the list.
    if (filters.status) {
      loadTasks();
    }
  };

  return (
    <>
      <PageHeader
        title="My Tasks"
        description="Manage all your tasks across different projects."
      >
        <Link href="/dashboard/tasks/new">
          <Button>
            <Plus className="h-5 w-5 mr-1" />
            New Task
          </Button>
        </Link>
      </PageHeader>

      <TaskFilters filters={filters} onFilterChange={handleFilterChange} />

      {loading && tasks.length === 0 ? (
        <PageLoader />
      ) : tasks.length === 0 ? (
        <EmptyState
          title="No tasks found"
          description={filters.search || filters.status || filters.priority ? "Try adjusting your search or filters." : "You have no tasks assigned."}
          type="tasks"
          action={
            !filters.search && !filters.status && !filters.priority ? (
              <Link href="/dashboard/tasks/new">
                <Button variant="secondary">Create Task</Button>
              </Link>
            ) : null
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onDelete={confirmDelete}
                onComplete={handleComplete}
              />
            ))}
          </div>

          {/* Pagination could go here */}
        </>
      )}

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
