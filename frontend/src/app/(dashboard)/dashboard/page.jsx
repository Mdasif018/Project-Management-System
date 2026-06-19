'use client';

import { useEffect, useState } from 'react';
import { FolderKanban, CheckSquare, Clock, AlertCircle } from 'lucide-react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';
import PageHeader from '@/components/layout/PageHeader';
import StatsCard from '@/components/dashboard/StatsCard';
import RecentActivity from '@/components/dashboard/RecentActivity';
import { PageLoader } from '@/components/ui/Spinner';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        setStats(res.data.data.stats);
      } catch (err) {
        toast.error('Failed to load dashboard statistics');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading || !stats) {
    return <PageLoader />;
  }

  return (
    <>
      <PageHeader 
        title={`Welcome back, ${user?.fullName.split(' ')[0]}!`}
        description="Here's what's happening with your projects today."
      />

      {/* Main Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Total Projects"
          value={stats.totalProjects}
          icon={FolderKanban}
          colorClass="text-violet-500"
          trend={{ value: stats.projectsInProgress, label: 'in progress', isPositive: true }}
        />
        <StatsCard
          title="Total Tasks"
          value={stats.totalTasks}
          icon={CheckSquare}
          colorClass="text-indigo-500"
        />
        <StatsCard
          title="Completed Tasks"
          value={stats.completedTasks}
          icon={CheckSquare}
          colorClass="text-emerald-500"
        />
        <StatsCard
          title="Pending Tasks"
          value={stats.pendingTasks}
          icon={Clock}
          colorClass="text-amber-500"
          trend={{ value: stats.upcomingTasks.length, label: 'due soon', isPositive: false }}
        />
      </div>

      {/* Task Priority & Status Visualization (could add charts here later) */}
      
      {/* Activity Sections */}
      <div className="mt-8">
        <RecentActivity 
          projects={stats.recentProjects} 
          tasks={stats.upcomingTasks.length > 0 ? stats.upcomingTasks : stats.recentTasks} 
          title={stats.upcomingTasks.length > 0 ? "Upcoming Tasks" : "Recent Tasks"}
        />
      </div>
    </>
  );
}
