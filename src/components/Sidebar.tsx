'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  HomeIcon,
  UserGroupIcon,
  BookOpenIcon,
  ClipboardDocumentListIcon,
  CogIcon,
  ArrowLeftOnRectangleIcon,
  AcademicCapIcon,
  BanknotesIcon,
  ChartBarIcon,
  BellIcon,
  DocumentTextIcon,
  UserPlusIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Image from 'next/image';
import { useState } from 'react';

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

interface SidebarProps {
  userType: 'admin' | 'lecturer' | 'student';
  userName: string;
  userEmail: string;
  sidebarOpen?: boolean;
  setSidebarOpen?: (open: boolean) => void;
}

const sidebarItems = {
  admin: [
    { name: 'Dashboard', href: '/admin/dashboard', icon: HomeIcon },
    { name: 'Students', href: '/admin/students', icon: UserGroupIcon },
    { name: 'Staff', href: '/admin/staff', icon: UserGroupIcon },
    { name: 'Programs', href: '/admin/programs', icon: AcademicCapIcon },
    { name: 'Intakes', href: '/admin/intakes', icon: ClipboardDocumentListIcon },
    { name: 'Library', href: '/admin/library', icon: BookOpenIcon },
    { name: 'Finances', href: '/admin/finances', icon: BanknotesIcon },
    { name: 'Reports', href: '/admin/reports', icon: ChartBarIcon },
    { name: 'Registration', href: '/admin/registration', icon: UserPlusIcon },
    { name: 'Settings', href: '/admin/settings', icon: CogIcon },
  ],
  lecturer: [
    { name: 'Dashboard', href: '/lecturer/dashboard', icon: HomeIcon },
    { name: 'My Classes', href: '/lecturer/classes', icon: AcademicCapIcon },
    { name: 'Students', href: '/lecturer/students', icon: UserGroupIcon },
    { name: 'Assignments', href: '/lecturer/assignments', icon: ClipboardDocumentListIcon },
    { name: 'Grades', href: '/lecturer/grades', icon: ChartBarIcon },
    { name: 'Library', href: '/lecturer/library', icon: BookOpenIcon },
    { name: 'Exams', href: '/lecturer/exams', icon: DocumentTextIcon },
    { name: 'Notice Board', href: '/lecturer/notices', icon: BellIcon },
  ],
  student: [
    { name: 'Dashboard', href: '/student/dashboard', icon: HomeIcon },
    { name: 'My Profile', href: '/student/profile', icon: UserGroupIcon },
    { name: 'Results', href: '/student/results', icon: ChartBarIcon },
    { name: 'Library', href: '/student/library', icon: BookOpenIcon },
    { name: 'Exams', href: '/student/exams', icon: DocumentTextIcon },
    { name: 'Notice Board', href: '/student/notices', icon: BellIcon },
    { name: 'Assignments', href: '/student/assignments', icon: ClipboardDocumentListIcon },
  ],
};

export default function Sidebar({ 
  userType, 
  userName, 
  userEmail, 
  sidebarOpen: externalSidebarOpen, 
  setSidebarOpen: externalSetSidebarOpen 
}: SidebarProps) {
  const pathname = usePathname();
  const items = sidebarItems[userType];
  const [internalSidebarOpen, setInternalSidebarOpen] = useState(false);
  
  // Use external state if provided, otherwise use internal state
  const sidebarOpen = externalSidebarOpen !== undefined ? externalSidebarOpen : internalSidebarOpen;
  const setSidebarOpen = externalSetSidebarOpen || setInternalSidebarOpen;

  const getThemeColors = () => {
    switch (userType) {
      case 'admin':
        return {
          primary: 'from-blue-600 to-indigo-600',
          secondary: 'from-blue-500 to-indigo-500',
          accent: 'bg-blue-50/80',
          activeGradient: 'from-blue-600 to-indigo-600',
          activeShadow: 'shadow-blue-500/25',
        };
      case 'lecturer':
        return {
          primary: 'from-emerald-600 to-teal-600',
          secondary: 'from-emerald-500 to-teal-500',
          accent: 'bg-emerald-50/80',
          activeGradient: 'from-emerald-600 to-teal-600',
          activeShadow: 'shadow-emerald-500/25',
        };
      case 'student':
        return {
          primary: 'from-purple-600 to-violet-600',
          secondary: 'from-purple-500 to-violet-500',
          accent: 'bg-purple-50/80',
          activeGradient: 'from-purple-600 to-violet-600',
          activeShadow: 'shadow-purple-500/25',
        };
    }
  };

  const colors = getThemeColors();

  return (
    <>
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/95 backdrop-blur-xl border-r border-slate-200/60 shadow-xl transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center px-6 py-6 border-b border-slate-200/60">
            <div className="flex items-center">
              <Image
                  src="/logo.png"
                  alt="Tanshi LMS Logo"
                  width={40}
                  height={40}
                  className="h-10 w-10 "
                />
              <div className="ml-3">
                <span className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  Tanshi LMS
                </span>
                <p className="text-xs text-slate-500 capitalize font-medium">{userType} Portal</p>
              </div>
            </div>
          </div>
          
          {/* User Profile */}
          <div className="p-4 border-b border-slate-200/60">
            <div className={`flex items-center px-4 py-3 ${colors.accent} rounded-xl`}>
              <div className="flex-shrink-0">
                <div className={`w-10 h-10 bg-gradient-to-r ${colors.primary} rounded-full flex items-center justify-center`}>
                  <span className="text-white font-semibold text-sm">
                    {userName.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="ml-3 flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{userName}</p>
                <p className="text-xs text-slate-500 truncate">{userEmail}</p>
              </div>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {items.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={clsx(
                    'flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200',
                    isActive
                      ? `bg-gradient-to-r ${colors.activeGradient} text-white shadow-lg ${colors.activeShadow}`
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  )}
                  onClick={() => {
                    // Close sidebar on mobile when clicking a link
                    if (window.innerWidth < 1024) {
                      setSidebarOpen(false);
                    }
                  }}
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-slate-200/60">
            <Link
              href="/landing"
              className="flex items-center px-4 py-3 text-sm font-medium rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-all duration-200"
              onClick={() => {
                // Close sidebar on mobile when logging out
                if (window.innerWidth < 1024) {
                  setSidebarOpen(false);
                }
              }}
            >
              <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-3" />
              Logout
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile toggle button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={`fixed top-4 left-4 z-50 lg:hidden p-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg border border-slate-200/60 ${
          sidebarOpen ? 'translate-x-64' : 'translate-x-0'
        } transition-transform duration-300`}
      >
        {sidebarOpen ? (
          <XMarkIcon className="h-5 w-5 text-slate-600" />
        ) : (
          <Bars3Icon className="h-5 w-5 text-slate-600" />
        )}
      </button>
    </>
  );
}