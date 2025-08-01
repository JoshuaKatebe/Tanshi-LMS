'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  MagnifyingGlassIcon,
  UserGroupIcon,
  EnvelopeIcon,
  AcademicCapIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';

export default function Students() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');

  const students = [
    {
      id: 1,
      name: 'Sarah Mwamba',
      email: 's.mwamba@student.lhi.edu.zm',
      class: 'NURS 101',
      studentId: 'LHI2024001',
      phone: '+260 97 123 4567',
      status: 'Active',
      gpa: 3.8
    },
    {
      id: 2,
      name: 'John Banda',
      email: 'j.banda@student.lhi.edu.zm',
      class: 'NURS 201',
      studentId: 'LHI2024002',
      phone: '+260 97 234 5678',
      status: 'Active',
      gpa: 3.5
    },
    {
      id: 3,
      name: 'Mary Tembo',
      email: 'm.tembo@student.lhi.edu.zm',
      class: 'NURS 301',
      studentId: 'LHI2024003',
      phone: '+260 97 345 6789',
      status: 'Active',
      gpa: 3.9
    },
    {
      id: 4,
      name: 'Peter Zulu',
      email: 'p.zulu@student.lhi.edu.zm',
      class: 'NURS 401',
      studentId: 'LHI2024004',
      phone: '+260 97 456 7890',
      status: 'Active',
      gpa: 3.6
    },
    {
      id: 5,
      name: 'Grace Phiri',
      email: 'g.phiri@student.lhi.edu.zm',
      class: 'NURS 101',
      studentId: 'LHI2024005',
      phone: '+260 97 567 8901',
      status: 'Active',
      gpa: 3.7
    }
  ];

  const classes = ['all', 'NURS 101', 'NURS 201', 'NURS 301', 'NURS 401'];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === 'all' || student.class === selectedClass;
    return matchesSearch && matchesClass;
  });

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
            <UserGroupIcon className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">My Students</h1>
          </div>
          <p className="text-gray-600">
            Manage and view information about your students across all classes.
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search students by name, email, or student ID..."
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
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredStudents.length} of {students.length} students
          </p>
        </div>

        {/* Students Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map((student) => (
            <div key={student.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              {/* Student Avatar and Name */}
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-800 font-semibold text-lg">
                    {student.name.charAt(0)}
                  </span>
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-semibold text-gray-900">{student.name}</h3>
                  <p className="text-sm text-gray-500">{student.studentId}</p>
                </div>
              </div>

              {/* Student Details */}
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <EnvelopeIcon className="h-4 w-4 mr-2" />
                  <span className="truncate">{student.email}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <AcademicCapIcon className="h-4 w-4 mr-2" />
                  <span>{student.class}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">GPA: {student.gpa}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    student.status === 'Active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {student.status}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex space-x-2">
                <button className="flex-1 bg-blue-600 text-white text-sm py-2 px-3 rounded-md hover:bg-blue-700 transition-colors">
                  View Profile
                </button>
                <button className="flex-1 bg-gray-200 text-gray-700 text-sm py-2 px-3 rounded-md hover:bg-gray-300 transition-colors">
                  Message
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <UserGroupIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No students found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

