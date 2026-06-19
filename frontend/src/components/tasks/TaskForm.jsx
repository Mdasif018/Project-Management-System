'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toISODateString } from '@/lib/utils';
import { useProjects } from '@/hooks/useProjects';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const taskSchema = z.object({
  name: z.string().min(1, 'Task name is required').max(200),
  description: z.string().max(2000).optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).default('MEDIUM'),
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED']).default('PENDING'),
  dueDate: z.string().optional(),
  projectId: z.string().min(1, 'Project is required'),
});

export default function TaskForm({ initialData = {}, onSubmit, loading, isEditing = false, prefilledProjectId = null }) {
  const { projects, fetchProjects } = useProjects();
  
  useEffect(() => {
    fetchProjects({ limit: 100 }); // fetch enough projects for the dropdown
  }, [fetchProjects]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      name: initialData.name || '',
      description: initialData.description || '',
      priority: initialData.priority || 'MEDIUM',
      status: initialData.status || 'PENDING',
      dueDate: initialData.dueDate ? toISODateString(initialData.dueDate) : '',
      projectId: initialData.projectId || prefilledProjectId || '',
    },
  });

  const handleFormSubmit = (data) => {
    const payload = {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : null,
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="glass-card p-6 rounded-2xl space-y-6">
        
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-300">Project <span className="text-red-400">*</span></label>
          <select
            {...register('projectId')}
            className={`w-full rounded-xl bg-[#111827] border border-white/10 text-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500/50 appearance-none ${errors.projectId ? 'border-red-500/50' : ''}`}
            disabled={isEditing}
          >
            <option value="">Select a project...</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          {errors.projectId && <p className="text-sm text-red-400">{errors.projectId.message}</p>}
        </div>

        <Input
          label="Task Name"
          placeholder="What needs to be done?"
          {...register('name')}
          error={errors.name?.message}
        />

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-300">Description</label>
          <textarea
            {...register('description')}
            rows={4}
            className={`w-full rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all duration-200 resize-none ${errors.description ? 'border-red-500/50 focus:ring-red-500/50' : ''}`}
            placeholder="Detailed description..."
          />
          {errors.description && <p className="text-sm text-red-400">{errors.description.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-300">Priority</label>
            <select
              {...register('priority')}
              className="w-full rounded-xl bg-[#111827] border border-white/10 text-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500/50 appearance-none"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-300">Status</label>
            <select
              {...register('status')}
              className="w-full rounded-xl bg-[#111827] border border-white/10 text-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500/50 appearance-none"
            >
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

          <Input
            label="Due Date"
            type="date"
            {...register('dueDate')}
            error={errors.dueDate?.message}
            className="[&::-webkit-calendar-picker-indicator]:invert"
          />
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="secondary"
          onClick={() => window.history.back()}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {isEditing ? 'Save Changes' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
}
