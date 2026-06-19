'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useTasks } from '@/hooks/useTasks';
import PageHeader from '@/components/layout/PageHeader';
import TaskForm from '@/components/tasks/TaskForm';

export default function NewTaskPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const projectId = searchParams.get('projectId');
  
  const { createTask, loading } = useTasks();

  const handleSubmit = async (data) => {
    try {
      await createTask(data);
      // Redirect back to the project if came from project page, else tasks page
      if (projectId) {
        router.push(`/dashboard/projects/${projectId}`);
      } else {
        router.push('/dashboard/tasks');
      }
    } catch (err) {
      // Error handled by hook toast
    }
  };

  return (
    <>
      <PageHeader
        title="Create New Task"
        description="Add a new task to track your work."
      />
      <div className="max-w-4xl mx-auto">
         <TaskForm 
            onSubmit={handleSubmit} 
            loading={loading} 
            prefilledProjectId={projectId}
         />
      </div>
    </>
  );
}
