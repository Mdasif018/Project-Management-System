'use client';

import { useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { useProjects } from '@/hooks/useProjects';
import PageHeader from '@/components/layout/PageHeader';
import ProjectForm from '@/components/projects/ProjectForm';
import { PageLoader } from '@/components/ui/Spinner';

export default function EditProjectPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { project, loading, fetchProjectById, updateProject } = useProjects();

  useEffect(() => {
    fetchProjectById(id);
  }, [id, fetchProjectById]);

  const handleSubmit = async (data) => {
    try {
      await updateProject(id, data);
      router.push(`/dashboard/projects/${id}`);
    } catch (err) {
      // Handled in hook
    }
  };

  if (loading && !project) {
    return <PageLoader />;
  }

  if (!project) return null;

  return (
    <>
      <PageHeader
        title="Edit Project"
        description="Update project details and status."
      />
      <div className="max-w-4xl mx-auto">
        <ProjectForm 
          initialData={project} 
          onSubmit={handleSubmit} 
          loading={loading}
          isEditing={true}
        />
      </div>
    </>
  );
}
