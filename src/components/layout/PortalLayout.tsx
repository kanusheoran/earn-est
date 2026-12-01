import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StudentSidebar } from './StudentSidebar';
import { CoordinatorSidebar } from './CoordinatorSidebar';
import { EnterpriseSidebar } from './EnterpriseSidebar';
import { ToastContainer } from '../common/ToastNotification';
import { QuickRoleSwitcher } from '../common/QuickRoleSwitcher';

interface PortalLayoutProps {
  role: 'student' | 'coordinator' | 'enterprise';
  children: React.ReactNode;
}

const SIDEBAR_STORAGE_KEY = 'earnest_sidebar_collapsed';

export const PortalLayout: React.FC<PortalLayoutProps> = ({ role, children }) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const { currentStudent, currentOrganization } = useApp();

  const handleToggleCollapse = () => {
    setIsSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const SidebarComponent =
    role === 'coordinator'
      ? CoordinatorSidebar
      : role === 'enterprise'
      ? EnterpriseSidebar
      : StudentSidebar;

  const roleMeta = {
    student: {
      badge: 'Student View',
      bg: 'bg-[#FFF0F3] text-[#FF3366] border-rose-200',
    },
    coordinator: {
      badge: 'Coordinator View',
      bg: 'bg-[#F3E8FF] text-purple-800 border-purple-200',
    },
    enterprise: {
      badge: 'Enterprise View',
      bg: 'bg-slate-100 text-[#0F172A] border-slate-200',
    },
  }[role];

  return (
    <div className="min-h-screen bg-[#FFFDF9] flex flex-col md:flex-row antialiased text-[#0F172A]">
      {/* Desktop & Tablet Persistent Collapsible Sidebar */}
      <div className="hidden md:block shrink-0 sticky top-0 h-screen z-30">
        <SidebarComponent
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={handleToggleCollapse}
        />
      </div>

      {/* Mobile Top Header */}
      <div className="md:hidden sticky top-0 z-40 bg-[#0B1120] text-white border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            className="p-1.5 rounded-xl text-slate-200 hover:bg-white/10 transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          <Link
            to="/"
            className="font-display font-extrabold text-lg text-white hover:opacity-90 transition-opacity"
            title="Go to Main Dashboard"
          >
            Earnest<span className="text-[#FF3366]">.</span>
          </Link>
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${roleMeta.bg}`}
          >
            {roleMeta.badge}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {role === 'student' && (
            <img
              src={currentStudent.avatarUrl}
              alt={currentStudent.name}
              className="w-8 h-8 rounded-full object-cover border border-white/20"
            />
          )}
          {role === 'enterprise' && (
            <img
              src={currentOrganization.logo}
              alt={currentOrganization.name}
              className="w-8 h-8 rounded-lg object-cover border border-white/20"
            />
          )}
        </div>
      </div>

      {/* Mobile Sidebar Slide-out Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-[#0B1120]/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative flex flex-col w-[264px] max-w-[85vw] z-10 shadow-2xl">
            <SidebarComponent
              isMobileDrawer={true}
              onCloseMobile={() => setMobileSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto transition-all duration-300">
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Shared Toasts and Role Switcher */}
      <ToastContainer />
      <QuickRoleSwitcher />
    </div>
  );
};
