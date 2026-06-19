'use client';

import { useState } from 'react';
import { Menu, Bell, User, Settings, Shield, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Modal from '@/components/ui/Modal';
import toast from 'react-hot-toast';

export default function Navbar({ onMenuClick }) {
  const { user, logout, updateProfile, updatePassword } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [editFullName, setEditFullName] = useState('');
  
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');

  const handleProfileUpdate = async () => {
    if (!editFullName) return;
    try {
      await updateProfile(editFullName);
      toast.success('Profile updated successfully!');
      setActiveModal(null);
    } catch (err) {
      // toast already handled in context
    }
  };

  const handleSecurityUpdate = async () => {
    if (!currentPass || !newPass) {
      toast.error('Both fields are required');
      return;
    }
    try {
      await updatePassword(currentPass, newPass);
      toast.success('Password updated successfully!');
      setCurrentPass('');
      setNewPass('');
      setActiveModal(null);
    } catch (err) {
      // Handled in context
    }
  };

  return (
    <div className="sticky top-0 z-10 flex-shrink-0 h-16 bg-[#07090E]/80 backdrop-blur-md border-b border-white/5 flex items-center shadow-sm">
      <button
        type="button"
        className="px-4 text-gray-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-violet-500 md:hidden"
        onClick={onMenuClick}
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      <div className="flex-1 px-4 sm:px-6 md:px-8 flex justify-end items-center">
        <div className="ml-4 flex items-center md:ml-6 gap-4">
          <button
            type="button"
            className="p-2 bg-white/5 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            <span className="sr-only">View notifications</span>
            <Bell className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Profile dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-3 pl-4 border-l border-white/10 focus:outline-none group"
            >
              <div className="hidden md:flex flex-col items-end group-hover:opacity-80 transition-opacity">
                <span className="text-sm font-medium text-white">{user?.fullName || 'User'}</span>
                <span className="text-xs text-gray-400">{user?.email || 'email@example.com'}</span>
              </div>
              <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform">
                {user?.fullName?.charAt(0).toUpperCase() || 'U'}
              </div>
            </button>

            {showProfileMenu && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowProfileMenu(false)}
                />
                <div className="absolute right-0 mt-3 w-64 rounded-2xl glass-card py-2 z-50 shadow-2xl border border-white/10 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-3 border-b border-white/5 bg-white/5">
                    <p className="text-sm font-medium text-white">{user?.fullName}</p>
                    <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                  </div>
                  
                  <div className="py-2">
                    <button 
                      onClick={() => { 
                        setEditFullName(user?.fullName || '');
                        setActiveModal('profile'); 
                        setShowProfileMenu(false); 
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors flex items-center gap-3"
                    >
                      <User className="w-4 h-4 text-gray-400" /> 
                      My Profile
                    </button>
                    <button 
                      onClick={() => { setActiveModal('security'); setShowProfileMenu(false); }}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors flex items-center gap-3"
                    >
                      <Shield className="w-4 h-4 text-gray-400" /> 
                      Security
                    </button>
                  </div>
                  
                  <div className="py-2 border-t border-white/5">
                    <button 
                      onClick={() => {
                        setShowProfileMenu(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-400/10 transition-colors flex items-center gap-3 font-medium"
                    >
                      <LogOut className="w-4 h-4" /> 
                      Sign out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Dynamic Modals */}
      <Modal
        isOpen={activeModal === 'profile'}
        onClose={() => setActiveModal(null)}
        title="My Profile"
        onConfirm={handleProfileUpdate}
        confirmText="Save Profile"
        confirmVariant="primary"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
            <input 
              type="text" 
              value={editFullName} 
              onChange={(e) => setEditFullName(e.target.value)}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
            <input type="email" defaultValue={user?.email} className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-gray-400 cursor-not-allowed" disabled />
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={activeModal === 'security'}
        onClose={() => setActiveModal(null)}
        title="Security"
        onConfirm={handleSecurityUpdate}
        confirmText="Update Password"
        confirmVariant="primary"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Current Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={currentPass}
              onChange={(e) => setCurrentPass(e.target.value)}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">New Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50" 
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
