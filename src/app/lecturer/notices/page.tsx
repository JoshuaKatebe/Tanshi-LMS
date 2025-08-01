'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  BellIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  AcademicCapIcon,
  CalendarIcon,
  ClockIcon,
  TagIcon
} from '@heroicons/react/24/outline';

export default function NoticeBoard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');

  const notices = [
    {
      id: 1,
      title: 'Midterm Examination Schedule Released',
      content: 'The midterm examination schedule for all courses has been published. Please check your individual course pages for specific dates and times. All exams will be conducted in the main examination hall.',
      category: 'academic',
      priority: 'high',
      author: 'Academic Office',
      date: '2024-03-15',
      time: '09:00 AM',
      tags: ['exams', 'schedule', 'important'],
      readCount: 156
    },
    {
      id: 2,
      title: 'Library Extended Hours During Exam Period',
      content: 'The library will extend its operating hours during the examination period. New hours: Monday-Friday: 6:00 AM - 11:00 PM, Saturday-Sunday: 8:00 AM - 10:00 PM. Additional study spaces have been arranged.',
      category: 'facility',
      priority: 'medium',
      author: 'Library Services',
      date: '2024-03-14',
      time: '02:30 PM',
      tags: ['library', 'study', 'hours'],
      readCount: 89
    },
    {
      id: 3,
      title: 'COVID-19 Safety Protocols Update',
      content: 'Updated safety protocols for clinical practice sessions. All students must complete health screening before entering clinical areas. Masks are mandatory in all clinical settings.',
      category: 'health',
      priority: 'high',
      author: 'Health & Safety Office',
      date: '2024-03-13',
      time: '11:15 AM',
      tags: ['covid', 'safety', 'clinical'],
      readCount: 203
    },
    {
      id: 4,
      title: 'Scholarship Applications Now Open',
      content: 'Merit-based scholarship applications for the next academic year are now open. Deadline for submission is April 30, 2024. Eligible students must maintain a minimum GPA of 3.5.',
      category: 'financial',
      priority: 'medium',
      author: 'Financial Aid Office',
      date: '2024-03-12',
      time: '10:00 AM',
      tags: ['scholarship', 'financial-aid', 'application'],
      readCount: 134
    },
    {
      id: 5,
      title: 'Guest Lecture: Modern Nursing Practices',
      content: 'Dr. Jennifer Adams from Johns Hopkins will deliver a guest lecture on "Modern Nursing Practices in Critical Care" on March 25, 2024, at 2:00 PM in Lecture Hall A.',
      category: 'event',
      priority: 'low',
      author: 'Nursing Department',
      date: '2024-03-11',
      time: '03:45 PM',
      tags: ['lecture', 'guest-speaker', 'nursing'],
      readCount: 67
    },
    {
      id: 6,
      title: 'Student Registration for Next Semester',
      content: 'Online registration for the next semester begins on March 20, 2024. Students are advised to meet with their academic advisors before registration. Priority registration for senior students.',
      category: 'academic',
      priority: 'high',
      author: 'Registrar Office',
      date: '2024-03-10',
      time: '01:20 PM',
      tags: ['registration', 'semester', 'advisory'],
      readCount: 198
    },
    {
      id: 7,
      title: 'Cafeteria Menu Update',
      content: 'New healthy meal options have been added to the cafeteria menu. Special dietary requirements can now be accommodated with advance notice. Nutritional information is available on request.',
      category: 'facility',
      priority: 'low',
      author: 'Dining Services',
      date: '2024-03-09',
      time: '12:00 PM',
      tags: ['cafeteria', 'meals', 'dietary'],
      readCount: 45
    },
    {
      id: 8,
      title: 'Clinical Placement Assignments',
      content: 'Clinical placement assignments for the next rotation have been posted on the student portal. Students should confirm their placements by March 18, 2024. Contact the clinical coordinator for any concerns.',
      category: 'academic',
      priority: 'high',
      author: 'Clinical Coordinator',
      date: '2024-03-08',
      time: '04:30 PM',
      tags: ['clinical', 'placement', 'rotation'],
      readCount: 172
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories', count: notices.length },
    { value: 'academic', label: 'Academic', count: notices.filter(n => n.category === 'academic').length },
    { value: 'health', label: 'Health & Safety', count: notices.filter(n => n.category === 'health').length },
    { value: 'facility', label: 'Facilities', count: notices.filter(n => n.category === 'facility').length },
    { value: 'financial', label: 'Financial', count: notices.filter(n => n.category === 'financial').length },
    { value: 'event', label: 'Events', count: notices.filter(n => n.category === 'event').length }
  ];

  const priorities = [
    { value: 'all', label: 'All Priorities' },
    { value: 'high', label: 'High Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'low', label: 'Low Priority' }
  ];

  const filteredNotices = notices.filter(notice => {
    const matchesSearch = notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notice.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notice.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || notice.category === selectedCategory;
    const matchesPriority = selectedPriority === 'all' || notice.priority === selectedPriority;
    
    return matchesSearch && matchesCategory && matchesPriority;
  });

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
      case 'medium':
        return <InformationCircleIcon className="h-5 w-5 text-yellow-500" />;
      case 'low':
        return <InformationCircleIcon className="h-5 w-5 text-blue-500" />;
      default:
        return <InformationCircleIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'low':
        return 'border-l-blue-500 bg-blue-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'academic':
        return <AcademicCapIcon className="h-4 w-4" />;
      case 'health':
        return <ExclamationTriangleIcon className="h-4 w-4" />;
      case 'facility':
        return <InformationCircleIcon className="h-4 w-4" />;
      case 'financial':
        return <TagIcon className="h-4 w-4" />;
      case 'event':
        return <CalendarIcon className="h-4 w-4" />;
      default:
        return <BellIcon className="h-4 w-4" />;
    }
  };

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
          <div className="flex items-center mb-4">
            <BellIcon className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Notice Board</h1>
          </div>
          <p className="text-gray-600">
            Stay updated with the latest announcements and important information.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search notices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label} ({category.count})
                  </option>
                ))}
              </select>
            </div>

            {/* Priority Filter */}
            <div>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {priorities.map(priority => (
                  <option key={priority.value} value={priority.value}>
                    {priority.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredNotices.length} of {notices.length} notices
          </p>
        </div>

        {/* Notices List */}
        <div className="space-y-6">
          {filteredNotices.map((notice) => (
            <div
              key={notice.id}
              className={`bg-white border-l-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 ${getPriorityColor(notice.priority)}`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3">
                    {getPriorityIcon(notice.priority)}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {notice.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center">
                          {getCategoryIcon(notice.category)}
                          <span className="ml-1 capitalize">{notice.category}</span>
                        </div>
                        <div className="flex items-center">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          {new Date(notice.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <ClockIcon className="h-4 w-4 mr-1" />
                          {notice.time}
                        </div>
                        <div className="flex items-center">
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {notice.readCount} views
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 leading-relaxed">
                  {notice.content}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">By {notice.author}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {notice.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredNotices.length === 0 && (
          <div className="text-center py-12">
            <BellIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notices found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
