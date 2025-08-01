'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  DocumentTextIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  CalendarIcon,
  ClockIcon,
  UserGroupIcon,
  MapPinIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

export default function Exams() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const exams = [
    {
      id: 1,
      title: 'Human Anatomy Final Exam',
      class: 'NURS 101',
      date: '2024-03-25',
      time: '09:00 AM',
      duration: 180, // minutes
      venue: 'Examination Hall A',
      totalStudents: 45,
      registeredStudents: 43,
      status: 'Scheduled',
      type: 'Final Exam',
      description: 'Comprehensive examination covering all topics in human anatomy course.',
      instructions: 'Bring ID card and exam permit. No electronic devices allowed.'
    },
    {
      id: 2,
      title: 'Pharmacology Midterm',
      class: 'NURS 201',
      date: '2024-03-20',
      time: '02:00 PM',
      duration: 120,
      venue: 'Room B-205',
      totalStudents: 38,
      registeredStudents: 38,
      status: 'Completed',
      type: 'Midterm',
      description: 'Midterm examination on drug classifications and mechanisms.',
      instructions: 'Closed book examination. Calculator allowed.'
    },
    {
      id: 3,
      title: 'Clinical Practice Assessment',
      class: 'NURS 301',
      date: '2024-04-05',
      time: '10:00 AM',
      duration: 240,
      venue: 'Clinical Skills Lab',
      totalStudents: 42,
      registeredStudents: 40,
      status: 'Scheduled',
      type: 'Practical Exam',
      description: 'Hands-on clinical skills assessment and evaluation.',
      instructions: 'Wear appropriate clinical attire. Bring stethoscope and nursing kit.'
    },
    {
      id: 4,
      title: 'Medical Ethics Quiz',
      class: 'NURS 401',
      date: '2024-03-18',
      time: '11:00 AM',
      duration: 60,
      venue: 'Room C-301',
      totalStudents: 31,
      registeredStudents: 29,
      status: 'Completed',
      type: 'Quiz',
      description: 'Short quiz on ethical principles in healthcare.',
      instructions: 'Open book examination. Reference materials allowed.'
    },
    {
      id: 5,
      title: 'Nursing Fundamentals Assessment',
      class: 'NURS 101',
      date: '2024-04-10',
      time: '01:00 PM',
      duration: 150,
      venue: 'Examination Hall B',
      totalStudents: 45,
      registeredStudents: 0,
      status: 'Draft',
      type: 'Assessment',
      description: 'Comprehensive assessment of basic nursing principles and practices.',
      instructions: 'To be determined.'
    }
  ];

  const classes = ['all', 'NURS 101', 'NURS 201', 'NURS 301', 'NURS 401'];
  const statuses = ['all', 'Draft', 'Scheduled', 'In Progress', 'Completed', 'Cancelled'];

  const filteredExams = exams.filter(exam => {
    const matchesSearch = exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.venue.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === 'all' || exam.class === selectedClass;
    const matchesStatus = selectedStatus === 'all' || exam.status === selectedStatus;
    return matchesSearch && matchesClass && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft':
        return 'bg-gray-100 text-gray-800';
      case 'Scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Final Exam':
        return 'bg-red-100 text-red-800';
      case 'Midterm':
        return 'bg-orange-100 text-orange-800';
      case 'Quiz':
        return 'bg-green-100 text-green-800';
      case 'Practical Exam':
        return 'bg-purple-100 text-purple-800';
      case 'Assessment':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${mins}m`;
  };

  const isUpcoming = (date: string) => {
    return new Date(date) > new Date();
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
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <DocumentTextIcon className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Exams</h1>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <PlusIcon className="h-5 w-5" />
              <span>Schedule Exam</span>
            </button>
          </div>
          <p className="text-gray-600">
            Schedule, manage, and track exams across all your classes.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <DocumentTextIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Exams</p>
                <p className="text-2xl font-bold text-gray-900">{exams.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <CalendarIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Scheduled</p>
                <p className="text-2xl font-bold text-gray-900">
                  {exams.filter(e => e.status === 'Scheduled').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <UserGroupIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">
                  {exams.filter(e => e.status === 'Completed').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-gray-100 p-3 rounded-lg">
                <PencilIcon className="h-6 w-6 text-gray-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Drafts</p>
                <p className="text-2xl font-bold text-gray-900">
                  {exams.filter(e => e.status === 'Draft').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search exams by title, description, or venue..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Class Filter */}
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-5 w-5 text-gray-400" />
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {classes.map(cls => (
                  <option key={cls} value={cls}>
                    {cls === 'all' ? 'All Classes' : cls}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredExams.length} of {exams.length} exams
          </p>
        </div>

        {/* Exams List */}
        <div className="space-y-6">
          {filteredExams.map((exam) => (
            <div key={exam.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{exam.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(exam.status)}`}>
                      {exam.status}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(exam.type)}`}>
                      {exam.type}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{exam.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      {new Date(exam.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <ClockIcon className="h-4 w-4 mr-2" />
                      {exam.time} ({formatDuration(exam.duration)})
                    </div>
                    <div className="flex items-center">
                      <MapPinIcon className="h-4 w-4 mr-2" />
                      {exam.venue}
                    </div>
                    <div className="flex items-center">
                      <UserGroupIcon className="h-4 w-4 mr-2" />
                      {exam.class}
                    </div>
                  </div>
                </div>
              </div>

              {/* Registration Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-600 font-medium">Total Students</p>
                      <p className="text-2xl font-bold text-blue-900">{exam.totalStudents}</p>
                    </div>
                    <UserGroupIcon className="h-8 w-8 text-blue-600" />
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-green-600 font-medium">Registered</p>
                      <p className="text-2xl font-bold text-green-900">{exam.registeredStudents}</p>
                      <p className="text-xs text-green-600">
                        {Math.round((exam.registeredStudents / exam.totalStudents) * 100)}% registered
                      </p>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${
                        exam.registeredStudents === exam.totalStudents ? 'text-green-600' : 'text-orange-600'
                      }`}>
                        {exam.totalStudents - exam.registeredStudents > 0 
                          ? `${exam.totalStudents - exam.registeredStudents} pending`
                          : 'All registered'
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instructions */}
              {exam.instructions && (
                <div className="bg-gray-50 p-3 rounded-lg mb-4">
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Instructions: </span>
                    {exam.instructions}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2">
                  <EyeIcon className="h-4 w-4" />
                  <span>View Details</span>
                </button>
                
                {exam.status !== 'Completed' && (
                  <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors flex items-center space-x-2">
                    <PencilIcon className="h-4 w-4" />
                    <span>Edit</span>
                  </button>
                )}

                {exam.status === 'Completed' && (
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors">
                    View Results
                  </button>
                )}

                {exam.status === 'Draft' && (
                  <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors flex items-center space-x-2">
                    <TrashIcon className="h-4 w-4" />
                    <span>Delete</span>
                  </button>
                )}
              </div>

              {/* Upcoming Indicator */}
              {isUpcoming(exam.date) && exam.status === 'Scheduled' && (
                <div className="mt-3 p-2 bg-yellow-50 border-l-4 border-yellow-400 rounded">
                  <p className="text-sm text-yellow-800">
                    <span className="font-medium">Upcoming:</span> This exam is scheduled for{' '}
                    {Math.ceil((new Date(exam.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days from now.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredExams.length === 0 && (
          <div className="text-center py-12">
            <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No exams found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find what you&apos;re looking for.
            </p>
          </div>
        )}

        {/* Create Exam Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Schedule New Exam</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Exam Title</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter exam title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select a class</option>
                      <option value="NURS 101">NURS 101</option>
                      <option value="NURS 201">NURS 201</option>
                      <option value="NURS 301">NURS 301</option>
                      <option value="NURS 401">NURS 401</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Exam Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="Quiz">Quiz</option>
                      <option value="Midterm">Midterm</option>
                      <option value="Final Exam">Final Exam</option>
                      <option value="Practical Exam">Practical Exam</option>
                      <option value="Assessment">Assessment</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                    <input
                      type="time"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Venue</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Room/Hall"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Exam description and topics covered"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Instructions for Students</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Special instructions, materials allowed, etc."
                  ></textarea>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Schedule Exam
                  </button>
                  <button
                    type="button"
                    className="px-6 bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 transition-colors"
                  >
                    Save as Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-6 bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
