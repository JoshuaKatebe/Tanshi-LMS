'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  UserGroupIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon,
  EyeIcon,
  PencilSquareIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

export default function AdminStudents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const students = [
    {
      id: 1,
      name: 'Sarah Mwamba',
      email: 's.mwamba@student.lhi.edu.zm',
      studentId: 'LHI2024001',
      program: 'Bachelor of Nursing',
      year: '2nd Year',
      phone: '+260 97 123 4567',
      status: 'Active',
      gpa: 3.8,
      intake: 'January 2023',
      guardian: 'Mrs. Alice Mwamba',
      address: 'Lusaka, Zambia'
    },
    {
      id: 2,
      name: 'John Banda',
      email: 'j.banda@student.lhi.edu.zm',
      studentId: 'LHI2024002',
      program: 'Clinical Medicine',
      year: '3rd Year',
      phone: '+260 97 234 5678',
      status: 'Active',
      gpa: 3.5,
      intake: 'September 2022',
      guardian: 'Mr. James Banda',
      address: 'Ndola, Zambia'
    },
    {
      id: 3,
      name: 'Mary Tembo',
      email: 'm.tembo@student.lhi.edu.zm',
      studentId: 'LHI2024003',
      program: 'Community Health',
      year: '1st Year',
      phone: '+260 97 345 6789',
      status: 'Active',
      gpa: 3.9,
      intake: 'January 2024',
      guardian: 'Mrs. Grace Tembo',
      address: 'Kitwe, Zambia'
    },
    {
      id: 4,
      name: 'Peter Zulu',
      email: 'p.zulu@student.lhi.edu.zm',
      studentId: 'LHI2024004',
      program: 'Laboratory Sciences',
      year: '4th Year',
      phone: '+260 97 456 7890',
      status: 'On Leave',
      gpa: 3.6,
      intake: 'September 2021',
      guardian: 'Mr. David Zulu',
      address: 'Livingstone, Zambia'
    },
    {
      id: 5,
      name: 'Grace Phiri',
      email: 'g.phiri@student.lhi.edu.zm',
      studentId: 'LHI2024005',
      program: 'Pharmacy Technology',
      year: '2nd Year',
      phone: '+260 97 567 8901',
      status: 'Active',
      gpa: 3.7,
      intake: 'January 2023',
      guardian: 'Mrs. Ruth Phiri',
      address: 'Kabwe, Zambia'
    },
    {
      id: 6,
      name: 'Michael Mulenga',
      email: 'm.mulenga@student.lhi.edu.zm',
      studentId: 'LHI2024006',
      program: 'Physiotherapy',
      year: '3rd Year',
      phone: '+260 97 678 9012',
      status: 'Active',
      gpa: 3.4,
      intake: 'September 2022',
      guardian: 'Mr. Joseph Mulenga',
      address: 'Chingola, Zambia'
    }
  ];

  const programs = ['all', 'Bachelor of Nursing', 'Clinical Medicine', 'Community Health', 'Laboratory Sciences', 'Pharmacy Technology', 'Physiotherapy'];
  const statuses = ['all', 'Active', 'On Leave', 'Graduated', 'Suspended'];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProgram = selectedProgram === 'all' || student.program === selectedProgram;
    const matchesStatus = selectedStatus === 'all' || student.status === selectedStatus;
    return matchesSearch && matchesProgram && matchesStatus;
  });

  const stats = [
    { label: 'Total Students', value: students.length, color: 'bg-blue-500' },
    { label: 'Active Students', value: students.filter(s => s.status === 'Active').length, color: 'bg-green-500' },
    { label: 'On Leave', value: students.filter(s => s.status === 'On Leave').length, color: 'bg-yellow-500' },
    { label: 'Average GPA', value: (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2), color: 'bg-purple-500' }
  ];

  return (
    <div className="flex">
      <Sidebar 
        userType="admin" 
        userName="Dr. Katebe" 
        userEmail="admin@lhi.edu.zm" 
      />
      
      <div className="flex-1 p-8 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <UserGroupIcon className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Students Management</h1>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition-colors">
              <PlusIcon className="h-5 w-5 mr-2" />
              Add New Student
            </button>
          </div>
          <p className="text-gray-600">Manage student records, enrollment, and academic information.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <UserGroupIcon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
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

            {/* Program Filter */}
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-5 w-5 text-gray-400" />
              <select
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {programs.map(program => (
                  <option key={program} value={program}>
                    {program === 'all' ? 'All Programs' : program}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-2">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Statuses' : status}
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

        {/* Students Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Program
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Year
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    GPA
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-800 font-semibold text-sm">
                            {student.name.charAt(0)}
                          </span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{student.name}</div>
                          <div className="text-sm text-gray-500">{student.studentId}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{student.program}</div>
                      <div className="text-sm text-gray-500">{student.intake}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {student.year}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        student.status === 'Active' 
                          ? 'bg-green-100 text-green-800'
                          : student.status === 'On Leave'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {student.gpa}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900">
                          <PencilSquareIcon className="h-4 w-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
