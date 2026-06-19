'use client';

import { useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { useTasks } from '@/hooks/useTasks';
import PageHeader from '@/components/layout/PageHeader';
import TaskForm from '@/components/tasks/TaskForm';
import { PageLoader } from '@/components/ui/Spinner';

export default function EditTaskPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { task, loading, fetchTaskById, updateTask } = useTasks();

  useEffect(() => {
    fetchTaskById(id);
  }, [id, fetchTaskById]);

  const handleSubmit = async (data) => {
    try {
      await updateTask(id, data);
      router.push(`/dashboard/tasks/${id}`);
    } catch (err) {
      // Handled in hook
    }
  };

  if (loading && !task) {
    return <PageLoader />;
  }

  if (!task) return null;

  return (
    <>
      <PageHeader
        title="Edit Task"
        description="Update task details, status, or priority."
      />
      <div className="max-w-4xl mx-auto">
        <TaskForm 
          initialData={task} 
          onSubmit={handleSubmit} 
          loading={loading}
          isEditing={true}
        />
      </div>
    </>
  );
}
