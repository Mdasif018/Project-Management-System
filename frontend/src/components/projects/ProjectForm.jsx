'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toISODateString } from '@/lib/utils';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const projectSchema = z.object({
  name: z.string().min(1, 'Project name is required').max(200),
  description: z.string().max(2000).optional(),
  status: z.enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED']).default('NOT_STARTED'),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export default function ProjectForm({ initialData = {}, onSubmit, loading, isEditing = false }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: initialData.name || '',
      description: initialData.description || '',
      status: initialData.status || 'NOT_STARTED',
      startDate: initialData.startDate ? toISODateString(initialData.startDate) : '',
      endDate: initialData.endDate ? toISODateString(initialData.endDate) : '',
    },
  });

  const handleFormSubmit = (data) => {
    // Clean empty date strings back to null/undefined
    const payload = {
      ...data,
      startDate: data.startDate ? new Date(data.startDate).toISOString() : null,
      endDate: data.endDate ? new Date(data.endDate).toISOString() : null,
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="glass-card p-6 rounded-2xl space-y-6">
        <Input
          label="Project Name"
          placeholder="e.g., E-Commerce Platform"
          {...register('name')}
          error={errors.name?.message}
        />

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-300">Description</label>
          <textarea
            {...register('description')}
            rows={4}
            className={`w-full rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all duration-200 resize-none ${errors.description ? 'border-red-500/50 focus:ring-red-500/50' : ''}`}
            placeholder="Describe the project..."
          />
          {errors.description && <p className="text-sm text-red-400">{errors.description.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-300">Status</label>
            <select
              {...register('status')}
              className="w-full rounded-xl bg-[#111827] border border-white/10 text-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500/50 appearance-none"
            >
              <option value="NOT_STARTED">Not Started</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

          <Input
            label="Start Date"
            type="date"
            {...register('startDate')}
            error={errors.startDate?.message}
            className="[&::-webkit-calendar-picker-indicator]:invert"
          />

          <Input
            label="Due Date"
            type="date"
            {...register('endDate')}
            error={errors.endDate?.message}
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
          {isEditing ? 'Save Changes' : 'Create Project'}
        </Button>
      </div>
    </form>
  );
}
