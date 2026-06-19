'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useProjects } from '@/hooks/useProjects';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import ProjectCard from '@/components/projects/ProjectCard';
import ProjectFilters from '@/components/projects/ProjectFilters';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import { PageLoader } from '@/components/ui/Spinner';

export default function ProjectsPage() {
  const { projects, loading, pagination, fetchProjects, deleteProject } = useProjects();
  const [filters, setFilters] = useState({ page: 1, limit: 12, sortBy: 'createdAt', sortOrder: 'desc' });
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);

  const loadProjects = useCallback(() => {
    fetchProjects(filters);
  }, [fetchProjects, filters]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const confirmDelete = (id) => {
    setProjectToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (projectToDelete) {
      await deleteProject(projectToDelete);
      setDeleteModalOpen(false);
      setProjectToDelete(null);
      if (projects.length === 1 && filters.page > 1) {
        setFilters(f => ({ ...f, page: f.page - 1 }));
      } else {
        loadProjects();
      }
    }
  };

  return (
    <>
      <PageHeader
        title="Projects"
        description="Manage your ongoing and completed projects."
      >
        <Link href="/dashboard/projects/new">
          <Button>
            <Plus className="h-5 w-5 mr-1" />
            New Project
          </Button>
        </Link>
      </PageHeader>

      <ProjectFilters filters={filters} onFilterChange={handleFilterChange} />

      {loading && projects.length === 0 ? (
        <PageLoader />
      ) : projects.length === 0 ? (
        <EmptyState
          title="No projects found"
          description={filters.search ? "Try adjusting your search or filters." : "Get started by creating your first project."}
          type="projects"
          action={
            !filters.search && !filters.status ? (
              <Link href="/dashboard/projects/new">
                <Button variant="secondary">Create Project</Button>
              </Link>
            ) : null
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onDelete={confirmDelete}
              />
            ))}
          </div>

          {/* Pagination could be added here later */}
        </>
      )}

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Project"
        onConfirm={handleDelete}
        confirmText="Delete"
        loading={loading}
      >
        <p>Are you sure you want to delete this project? This action cannot be undone and will delete all associated tasks.</p>
      </Modal>
    </>
  );
}
