'use client';

import { 
  UserGroupIcon, 
  AcademicCapIcon, 
  BanknotesIcon, 
  ClipboardDocumentListIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ChartBarIcon,
  PlusIcon,
  BellIcon,
  
  CalendarIcon,
  ClockIcon,
  
} from '@heroicons/react/24/outline';
import { MenuIcon, TrendingUpIcon } from 'lucide-react';
import { useState } from 'react';
import Sidebar from '@/components/Sidebar';

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    {
      name: 'Total Students',
      value: '2,847',
      change: '+12%',
      changeType: 'increase',
      icon: UserGroupIcon,
      gradient: 'from-blue-500 to-indigo-600',
      bgGradient: 'from-blue-50 to-indigo-50'
    },
    {
      name: 'Active Programs',
      value: '6',
      change: '+1',
      changeType: 'increase',
      icon: AcademicCapIcon,
      gradient: 'from-emerald-500 to-teal-600',
      bgGradient: 'from-emerald-50 to-teal-50'
    },
    {
      name: 'Total Revenue',
      value: 'K850,450',
      change: '+8.2%',
      changeType: 'increase',
      icon: BanknotesIcon,
      gradient: 'from-amber-500 to-orange-600',
      bgGradient: 'from-amber-50 to-orange-50'
    },
    {
      name: 'Pending Applications',
      value: '89',
      change: '-15%',
      changeType: 'decrease',
      icon: ClipboardDocumentListIcon,
      gradient: 'from-purple-500 to-pink-600',
      bgGradient: 'from-purple-50 to-pink-50'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'New student registration',
      user: 'Sarah Mwamba',
      time: '2 hours ago',
      status: 'completed',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      id: 2,
      action: 'Tuition payment received',
      user: 'John Banda',
      time: '3 hours ago',
      status: 'completed',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      id: 3,
      action: 'Exam results published',
      user: 'Dr. Chanda',
      time: '5 hours ago',
      status: 'completed',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 4,
      action: 'Library book returned',
      user: 'Mary Tembo',
      time: '1 day ago',
      status: 'completed',
      color: 'from-amber-500 to-orange-500'
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'New Intake Registration',
      date: 'March 15, 2025',
      time: '09:00 AM',
      type: 'registration',
      color: 'border-blue-400'
    },
    {
      id: 2,
      title: 'Staff Meeting',
      date: 'March 18, 2025',
      time: '02:00 PM',
      type: 'meeting',
      color: 'border-emerald-400'
    },
    {
      id: 3,
      title: 'Final Exams Begin',
      date: 'March 25, 2025',
      time: '08:00 AM',
      type: 'exam',
      color: 'border-purple-400'
    }
  ];

  const programs = [
    { name: 'Bachelor of Nursing', students: 892, color: 'bg-blue-500', percentage: 31 },
    { name: 'Clinical Medicine', students: 654, color: 'bg-emerald-500', percentage: 23 },
    { name: 'Community Health', students: 423, color: 'bg-amber-500', percentage: 15 },
    { name: 'Laboratory Sciences', students: 378, color: 'bg-purple-500', percentage: 13 },
    { name: 'Pharmacy Technology', students: 289, color: 'bg-red-500', percentage: 10 },
    { name: 'Physiotherapy', students: 211, color: 'bg-indigo-500', percentage: 8 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Sidebar - simplified for demo */}
      <Sidebar 
        userType="admin" 
        userName="Dr. Katebe" 
        userEmail="admin@lhi.edu.zm" 
      />

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top header */}
        <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm sticky top-0 z-30">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden"
                >
                  <MenuIcon className="h-6 w-6" />
                </button>
                <h1 className="ml-2 text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent lg:ml-0">
                  Dashboard
                </h1>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <BellIcon className="h-6 w-6 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                </div>
                <div className="text-sm text-slate-600 hidden sm:block">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Welcome back, Dr. Katebe! 👋
            </h2>
            <p className="text-slate-600 text-lg">
              Here's what's happening at Lusaka Health Institute today
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => (
              <div key={stat.name} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">{stat.name}</p>
                    <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      {stat.changeType === 'increase' ? (
                        <TrendingUpIcon className="h-4 w-4 text-emerald-500 mr-1" />
                      ) : (
                        <ArrowTrendingDownIcon className="h-4 w-4 text-red-500 mr-1" />
                      )}
                      <span className={`text-sm font-medium ${
                        stat.changeType === 'increase' ? 'text-emerald-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </span>
                      <span className="text-slate-500 text-sm ml-1">from last month</span>
                    </div>
                  </div>
                  <div className={`p-3 bg-gradient-to-r ${stat.gradient} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between">
                <div className="text-center lg:text-left mb-6 lg:mb-0">
                  <h3 className="text-3xl font-bold text-white mb-2">Quick Actions</h3>
                  <p className="text-blue-100 text-lg max-w-md">Streamline your administrative tasks with these quick access tools</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-all duration-300 flex items-center space-x-2 border border-white/30">
                    <PlusIcon className="h-5 w-5" />
                    <span>New Student</span>
                  </button>
                  <button className="bg-white text-slate-900 px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center space-x-2">
                    <ChartBarIcon className="h-5 w-5" />
                    <span>Generate Report</span>
                  </button>
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full"></div>
            </div>
          </div>

          {/* Charts and Activities Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Revenue Chart */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20">
              <div className="p-6 border-b border-slate-200/60">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-900">Monthly Revenue</h3>
                  <ChartBarIcon className="h-5 w-5 text-slate-400" />
                </div>
              </div>
              <div className="p-6">
                <div className="h-64 flex items-end justify-between space-x-2">
                  {[65, 78, 82, 75, 88, 95, 92, 87, 79, 85, 90, 88].map((height, index) => (
                    <div key={index} className="flex flex-col items-center group">
                      <div 
                        className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-t w-8 transition-all duration-300 hover:from-blue-600 hover:to-blue-500 group-hover:scale-105"
                        style={{ height: `${height}%` }}
                      ></div>
                      <span className="text-xs text-slate-500 mt-1">
                        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][index]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20">
              <div className="p-6 border-b border-slate-200/60">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-900">Recent Activities</h3>
                  <ClockIcon className="h-5 w-5 text-slate-400" />
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={activity.id} className="flex items-center space-x-4 p-4 bg-slate-50/80 rounded-xl border border-slate-200/40 hover:shadow-md transition-all duration-200">
                      <div className={`p-2 bg-gradient-to-r ${activity.color} rounded-lg`}>
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {activity.action}
                        </p>
                        <p className="text-sm text-slate-600">
                          {activity.user} • {activity.time}
                        </p>
                      </div>
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Program Enrollment */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20">
              <div className="p-6 border-b border-slate-200/60">
                <h3 className="text-xl font-bold text-slate-900">Program Enrollment</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {programs.map((program) => (
                    <div key={program.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 ${program.color} rounded-full`}></div>
                          <span className="text-sm font-medium text-slate-900">{program.name}</span>
                        </div>
                        <span className="text-sm text-slate-500">{program.students}</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                          className={`${program.color} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${program.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20">
              <div className="p-6 border-b border-slate-200/60">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-900">Upcoming Events</h3>
                  <CalendarIcon className="h-5 w-5 text-slate-400" />
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className={`border-l-4 ${event.color} pl-4 py-2 bg-slate-50/50 rounded-r-lg hover:shadow-md transition-all duration-200`}>
                      <h4 className="text-sm font-semibold text-slate-900">{event.title}</h4>
                      <p className="text-sm text-slate-600 flex items-center mt-1">
                        <CalendarIcon className="h-4 w-4 mr-1" />
                        {event.date} at {event.time}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20">
              <div className="p-6 border-b border-slate-200/60">
                <h3 className="text-xl font-bold text-slate-900">Quick Actions</h3>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <button className="w-full text-left px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 rounded-xl transition-all duration-300 border border-blue-200/50 hover:border-blue-300/50 group">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                        <UserGroupIcon className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-blue-900">Register New Student</span>
                    </div>
                  </button>
                  <button className="w-full text-left px-6 py-4 bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 rounded-xl transition-all duration-300 border border-emerald-200/50 hover:border-emerald-300/50 group">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                        <PlusIcon className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-emerald-900">Add New Staff Member</span>
                    </div>
                  </button>
                  <button className="w-full text-left px-6 py-4 bg-gradient-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 rounded-xl transition-all duration-300 border border-amber-200/50 hover:border-amber-300/50 group">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                        <ChartBarIcon className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-amber-900">Generate Report</span>
                    </div>
                  </button>
                  <button className="w-full text-left px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 rounded-xl transition-all duration-300 border border-purple-200/50 hover:border-purple-300/50 group">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                        <BanknotesIcon className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-purple-900">View Finances</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}