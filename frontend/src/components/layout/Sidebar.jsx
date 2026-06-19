'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FolderKanban, CheckSquare, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Projects', href: '/dashboard/projects', icon: FolderKanban },
    { name: 'Tasks', href: '/dashboard/tasks', icon: CheckSquare },
  ];

  return (
    <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-20">
      <div className="flex-1 flex flex-col min-h-0 bg-[#0B0F19] border-r border-white/5 shadow-2xl">
        <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0 px-6 mb-8">
            <div className="w-8 h-8 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-violet-500/30">
              <span className="font-bold text-white text-sm">PS</span>
            </div>
            <span className="text-xl font-semibold text-white tracking-tight">PMS</span>
          </div>

          {/* Navigation */}
          <nav className="mt-2 flex-1 px-4 space-y-2">
            {navigation.map((item) => {
              const isDashboardRoot = item.href === '/dashboard';
              const isActive = isDashboardRoot 
                ? pathname === '/dashboard' 
                : (pathname === item.href || pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-violet-600/10 text-violet-400'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon
                    className={`mr-3 flex-shrink-0 h-5 w-5 ${
                      isActive ? 'text-violet-400' : 'text-gray-500 group-hover:text-gray-300'
                    }`}
                    aria-hidden="true"
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="flex-shrink-0 flex flex-col p-4 space-y-2 border-t border-white/5">
          <button
            onClick={logout}
            className="group flex w-full items-center px-4 py-3 text-sm font-medium rounded-xl text-red-400 hover:bg-red-400/10 transition-all duration-200"
          >
            <LogOut className="mr-3 h-5 w-5 opacity-70 group-hover:opacity-100" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
