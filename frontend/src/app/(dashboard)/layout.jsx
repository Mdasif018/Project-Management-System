'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import { useAuth } from '@/context/AuthContext';
import { PageLoader } from '@/components/ui/Spinner';

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return <PageLoader />;
  }

  return (
    <div className="h-screen flex overflow-hidden bg-[#07090E]">
      <Sidebar />
      
      {/* Mobile sidebar overlay would go here if implemented fully */}
      
      <div className="flex flex-col w-0 flex-1 overflow-hidden md:pl-64">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          {/* subtle background gradient pattern */}
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5 pointer-events-none" />
          
          <div className="py-6 sm:py-8 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto relative relative z-0">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
