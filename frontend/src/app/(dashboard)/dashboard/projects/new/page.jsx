'use client';

import { useRouter } from 'next/navigation';
import { useProjects } from '@/hooks/useProjects';
import PageHeader from '@/components/layout/PageHeader';
import ProjectForm from '@/components/projects/ProjectForm';

export default function NewProjectPage() {
  const router = useRouter();
  const { createProject, loading } = useProjects();

  const handleSubmit = async (data) => {
    try {
      await createProject(data);
      router.push('/dashboard/projects');
    } catch (err) {
      // Error handled by hook toast
    }
  };

  return (
    <>
      <PageHeader
        title="Create New Project"
        description="Set up a new project space to organize your tasks."
      />
      <div className="max-w-4xl mx-auto">
         <ProjectForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </>
  );
}
