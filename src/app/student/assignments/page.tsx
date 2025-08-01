'use client';

import Sidebar from '@/components/Sidebar';
import {
  DocumentIcon,
  ClipboardDocumentListIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  CalendarIcon,
  PencilIcon
} from '@heroicons/react/24/outline';

export default function Assignments() {
  const assignments = [
    {
      id: 1,
      title: 'Pharmacology Assignment 1',
      course: 'NURS 201',
      dueDate: '2025-08-05',
      dueTime: '23:59',
      status: 'pending',
      description: 'Discuss the mechanisms of action for the following medications...'
    },
    {
      id: 2,
      title: 'Clinical Practice Reflective Journal',
      course: 'NURS 301',
      dueDate: '2025-08-12',
      dueTime: '18:00',
      status: 'completed',
      description: 'Reflect on your clinical experiences and the application of skills learned in real scenarios...'
    },
    {
      id: 3,
      title: 'Ethics Case Study Analysis',
      course: 'NURS 401',
      dueDate: '2025-08-18',
      dueTime: '16:00',
      status: 'pending',
      description: 'Analyze the ethical considerations in the provided case study focusing on patient autonomy...'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <ExclamationCircleIcon className="h-5 w-5 text-yellow-500" />;
      default:
        return <ExclamationCircleIcon className="h-5 w-5 text-gray-500" />;
    }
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
          <div className="flex items-center mb-4">
            <ClipboardDocumentListIcon className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
          </div>
          <p className="text-gray-600">
            Review and manage your assignments, with details and due dates.
          </p>
        </div>

        {/* Assignments List */}
        <div className="space-y-6">
          {assignments.map((assignment) => (
            <div
              key={assignment.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border-l-4"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3">
                    {getStatusIcon(assignment.status)}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {assignment.title}
                      </h3>
                      <div className="flex items-center text-gray-500 text-sm">
                        <DocumentIcon className="h-4 w-4 mr-1" />
                        {assignment.course}
                        <span className="mx-2">|</span>
                        <CalendarIcon className="h-4 w-4 mr-1" />
                        {new Date(assignment.dueDate).toLocaleDateString()} {assignment.dueTime}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <PencilIcon className="h-5 w-5 text-gray-400" />
                  </div>
                </div>

                <p className="text-gray-700 mb-2 leading-relaxed">
                  {assignment.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* No Assignments */}
        {assignments.length === 0 && (
          <div className="text-center py-12">
            <ClipboardDocumentListIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No assignments found</h3>
            <p className="text-gray-600">
              You have no assignments at the moment. Check back later or reach out to your instructors for more information.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
