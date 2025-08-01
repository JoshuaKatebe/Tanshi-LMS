'use client';

import Sidebar from '@/components/Sidebar';
import { 
  AcademicCapIcon, 
  ClipboardDocumentListIcon, 
  ChartBarIcon,
  BookOpenIcon,
  CalendarIcon,
  BellIcon
} from '@heroicons/react/24/outline';

export default function StudentDashboard() {
  const stats = [
    {
      name: 'Current GPA',
      value: '3.7',
      description: 'Overall performance',
      icon: ChartBarIcon,
      color: 'bg-purple-500'
    },
    {
      name: 'Enrolled Courses',
      value: '6',
      description: 'This semester',
      icon: AcademicCapIcon,
      color: 'bg-blue-500'
    },
    {
      name: 'Assignments Due',
      value: '3',
      description: 'This week',
      icon: ClipboardDocumentListIcon,
      color: 'bg-yellow-500'
    },
    {
      name: 'Library Books',
      value: '2',
      description: 'Currently borrowed',
      icon: BookOpenIcon,
      color: 'bg-green-500'
    }
  ];

  const currentCourses = [
    {
      id: 1,
      name: 'Human Anatomy',
      code: 'NURS 101',
      lecturer: 'Dr. Sarah Chanda',
      grade: 'A-',
      nextClass: 'Mon 09:00 AM',
      room: 'Room A-101'
    },
    {
      id: 2,
      name: 'Pharmacology',
      code: 'NURS 201',
      lecturer: 'Dr. John Mwanza',
      grade: 'B+',
      nextClass: 'Tue 11:00 AM',
      room: 'Room B-205'
    },
    {
      id: 3,
      name: 'Clinical Practice',
      code: 'NURS 301',
      lecturer: 'Dr. Mary Banda',
      grade: 'A',
      nextClass: 'Wed 02:00 PM',
      room: 'Clinical Lab'
    },
    {
      id: 4,
      name: 'Medical Ethics',
      code: 'NURS 401',
      lecturer: 'Dr. Peter Zulu',
      grade: 'A-',
      nextClass: 'Fri 10:00 AM',
      room: 'Room C-301'
    }
  ];

  const recentGrades = [
    {
      id: 1,
      assignment: 'Anatomy Quiz 3',
      course: 'NURS 101',
      grade: '92%',
      date: '2024-03-10'
    },
    {
      id: 2,
      assignment: 'Pharmacology Assignment',
      course: 'NURS 201',
      grade: '85%',
      date: '2024-03-08'
    },
    {
      id: 3,
      assignment: 'Clinical Report',
      course: 'NURS 301',
      grade: '96%',
      date: '2024-03-05'
    },
    {
      id: 4,
      assignment: 'Ethics Essay',
      course: 'NURS 401',
      grade: '89%',
      date: '2024-03-03'
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Anatomy Final Exam',
      date: '2024-03-20',
      time: '09:00 AM',
      type: 'exam',
      location: 'Main Hall'
    },
    {
      id: 2,
      title: 'Pharmacology Quiz',
      date: '2024-03-18',
      time: '11:00 AM',
      type: 'quiz',
      location: 'Room B-205'
    },
    {
      id: 3,
      title: 'Clinical Skills Assessment',
      date: '2024-03-22',
      time: '02:00 PM',
      type: 'assessment',
      location: 'Clinical Lab'
    }
  ];

  const notices = [
    {
      id: 1,
      title: 'Library Hours Extended',
      content: 'The library will now be open until 10 PM during exam period.',
      date: '2024-03-12',
      type: 'info'
    },
    {
      id: 2,
      title: 'New Health Protocols',
      content: 'Updated COVID-19 safety measures for clinical practice.',
      date: '2024-03-10',
      type: 'important'
    },
    {
      id: 3,
      title: 'Scholarship Applications Open',
      content: 'Applications for merit scholarships are now available.',
      date: '2024-03-08',
      type: 'opportunity'
    }
  ];

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'text-green-600 bg-green-100';
    if (grade.startsWith('B')) return 'text-blue-600 bg-blue-100';
    if (grade.startsWith('C')) return 'text-yellow-600 bg-yellow-100';
    return 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="flex">
      <Sidebar 
        userType="student" 
        userName="Sarah Mwamba" 
        userEmail="s.mwamba@student.lhi.edu.zm" 
      />
      
      <div className="flex-1 p-8 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, Sarah! Ready to learn today?</p>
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
          {/* Current Courses */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Courses</h3>
            <div className="space-y-4">
              {currentCourses.map((course) => (
                <div key={course.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{course.name}</h4>
                      <p className="text-sm text-gray-600">{course.code} • {course.lecturer}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getGradeColor(course.grade)}`}>
                      {course.grade}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p className="flex items-center">
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      Next: {course.nextClass}
                    </p>
                    <p className="flex items-center">
                      <AcademicCapIcon className="h-4 w-4 mr-2" />
                      {course.room}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Grades */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Grades</h3>
            <div className="space-y-4">
              {recentGrades.map((grade) => (
                <div key={grade.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{grade.assignment}</p>
                    <p className="text-sm text-gray-600">{grade.course} • {grade.date}</p>
                  </div>
                  <span className="text-lg font-bold text-purple-600">{grade.grade}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Events */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="border-l-4 border-purple-400 pl-4">
                  <h4 className="text-sm font-medium text-gray-900">{event.title}</h4>
                  <p className="text-sm text-gray-500">{event.location}</p>
                  <p className="text-xs text-gray-400">{event.date} at {event.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Notice Board */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-4">
              <BellIcon className="h-5 w-5 text-gray-400 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Notice Board</h3>
            </div>
            <div className="space-y-4">
              {notices.map((notice) => (
                <div key={notice.id} className="border-l-4 border-blue-400 pl-4">
                  <h4 className="text-sm font-medium text-gray-900">{notice.title}</h4>
                  <p className="text-xs text-gray-600 mt-1">{notice.content}</p>
                  <p className="text-xs text-gray-400 mt-1">{notice.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                <span className="text-sm font-medium text-purple-900">View Timetable</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <span className="text-sm font-medium text-blue-900">Access Library</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <span className="text-sm font-medium text-green-900">View Results</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors">
                <span className="text-sm font-medium text-yellow-900">Take Practice Exam</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
