'use client';

import Sidebar from '@/components/Sidebar';
import { 
  AcademicCapIcon, 
  UserGroupIcon, 
  ClipboardDocumentListIcon, 
  ChartBarIcon,
  BookOpenIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

export default function LecturerDashboard() {
  const stats = [
    {
      name: 'My Classes',
      value: '4',
      description: 'Active courses',
      icon: AcademicCapIcon,
      color: 'bg-green-500'
    },
    {
      name: 'Total Students',
      value: '156',
      description: 'Across all classes',
      icon: UserGroupIcon,
      color: 'bg-blue-500'
    },
    {
      name: 'Pending Assignments',
      value: '12',
      description: 'To be graded',
      icon: ClipboardDocumentListIcon,
      color: 'bg-yellow-500'
    },
    {
      name: 'Average Score',
      value: '78%',
      description: 'Class performance',
      icon: ChartBarIcon,
      color: 'bg-purple-500'
    }
  ];

  const myClasses = [
    {
      id: 1,
      name: 'Human Anatomy',
      code: 'NURS 101',
      students: 45,
      schedule: 'Mon, Wed, Fri - 09:00 AM',
      room: 'Room A-101',
      nextClass: '2024-03-15 09:00'
    },
    {
      id: 2,
      name: 'Pharmacology',
      code: 'NURS 201',
      students: 38,
      schedule: 'Tue, Thu - 11:00 AM',
      room: 'Room B-205',
      nextClass: '2024-03-16 11:00'
    },
    {
      id: 3,
      name: 'Clinical Practice',
      code: 'NURS 301',
      students: 42,
      schedule: 'Mon, Wed - 02:00 PM',
      room: 'Clinical Lab',
      nextClass: '2024-03-15 14:00'
    },
    {
      id: 4,
      name: 'Medical Ethics',
      code: 'NURS 401',
      students: 31,
      schedule: 'Fri - 10:00 AM',
      room: 'Room C-301',
      nextClass: '2024-03-17 10:00'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'Graded Assignment: Anatomy Quiz',
      time: '2 hours ago',
      class: 'NURS 101'
    },
    {
      id: 2,
      action: 'Posted new lecture notes',
      time: '4 hours ago',
      class: 'NURS 201'
    },
    {
      id: 3,
      action: 'Created new assignment',
      time: '1 day ago',
      class: 'NURS 301'
    },
    {
      id: 4,
      action: 'Updated course schedule',
      time: '2 days ago',
      class: 'NURS 401'
    }
  ];

  const upcomingDeadlines = [
    {
      id: 1,
      title: 'Anatomy Final Exam',
      date: '2024-03-20',
      class: 'NURS 101',
      type: 'exam'
    },
    {
      id: 2,
      title: 'Pharmacology Quiz',
      date: '2024-03-18',
      class: 'NURS 201',
      type: 'quiz'
    },
    {
      id: 3,
      title: 'Clinical Report Due',
      date: '2024-03-22',
      class: 'NURS 301',
      type: 'assignment'
    }
  ];

  const topPerformers = [
    { name: 'Sarah Mwamba', class: 'NURS 101', score: 95 },
    { name: 'John Banda', class: 'NURS 201', score: 92 },
    { name: 'Mary Tembo', class: 'NURS 301', score: 90 },
    { name: 'Peter Zulu', class: 'NURS 401', score: 88 },
    { name: 'Grace Phiri', class: 'NURS 101', score: 87 }
  ];

  return (
    <div className="flex">
      <Sidebar 
        userType="lecturer" 
        userName="Dr. Sarah Chanda" 
        userEmail="s.chanda@lhi.edu.zm" 
      />
      
      <div className="flex-1 p-8 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, Dr. Chanda</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* My Classes */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">My Classes</h3>
            <div className="space-y-4">
              {myClasses.map((cls) => (
                <div key={cls.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{cls.name}</h4>
                      <p className="text-sm text-gray-600">{cls.code}</p>
                    </div>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      {cls.students} students
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p className="flex items-center">
                      <ClockIcon className="h-4 w-4 mr-2" />
                      {cls.schedule}
                    </p>
                    <p className="flex items-center">
                      <AcademicCapIcon className="h-4 w-4 mr-2" />
                      {cls.room}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.action}
                    </p>
                    <p className="text-sm text-gray-500">
                      {activity.class} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Deadlines */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Deadlines</h3>
            <div className="space-y-4">
              {upcomingDeadlines.map((deadline) => (
                <div key={deadline.id} className="border-l-4 border-yellow-400 pl-4">
                  <h4 className="text-sm font-medium text-gray-900">{deadline.title}</h4>
                  <p className="text-sm text-gray-500">{deadline.class}</p>
                  <p className="text-xs text-gray-400">{deadline.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Top Performers */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performers</h3>
            <div className="space-y-3">
              {topPerformers.map((student, index) => (
                <div key={student.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-green-800">
                        #{index + 1}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{student.name}</p>
                      <p className="text-xs text-gray-500">{student.class}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-green-600">
                    {student.score}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <span className="text-sm font-medium text-green-900">Create Assignment</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <span className="text-sm font-medium text-blue-900">Grade Submissions</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                <span className="text-sm font-medium text-purple-900">Upload Notes</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors">
                <span className="text-sm font-medium text-yellow-900">Schedule Exam</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
