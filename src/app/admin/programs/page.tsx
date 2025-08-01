'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  AcademicCapIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon,
  EyeIcon,
  PencilSquareIcon,
  TrashIcon,
  ClockIcon,
  UserGroupIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';

export default function AdminPrograms() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const programs = [
    {
      id: 1,
      name: 'Bachelor of Nursing',
      code: 'BN',
      level: 'Undergraduate',
      duration: '4 years',
      status: 'Active',
      totalStudents: 892,
      tuitionFee: 'K25,000',
      description: 'Comprehensive nursing program preparing students for clinical practice and healthcare leadership.',
      requirements: 'Grade 12 Certificate with Biology, Chemistry, and Mathematics',
      subjects: ['Human Anatomy', 'Physiology', 'Pharmacology', 'Nursing Ethics', 'Clinical Practice'],
      startDate: '2024-01-15',
      applicationDeadline: '2023-12-01'
    },
    {
      id: 2,
      name: 'Clinical Medicine',
      code: 'CM',
      level: 'Undergraduate',
      duration: '3 years',
      status: 'Active',
      totalStudents: 654,
      tuitionFee: 'K30,000',
      description: 'Clinical medicine program focused on primary healthcare and medical practice.',
      requirements: 'Grade 12 Certificate with Biology, Chemistry, Physics, and Mathematics',
      subjects: ['Medical Ethics', 'Pathology', 'Clinical Diagnosis', 'Emergency Medicine', 'Public Health'],
      startDate: '2024-01-15',
      applicationDeadline: '2023-12-01'
    },
    {
      id: 3,
      name: 'Community Health',
      code: 'CH',
      level: 'Undergraduate',
      duration: '3 years',
      status: 'Active',
      totalStudents: 423,
      tuitionFee: 'K18,000',
      description: 'Community health program emphasizing preventive healthcare and health promotion.',
      requirements: 'Grade 12 Certificate with Biology and at least one science subject',
      subjects: ['Epidemiology', 'Health Promotion', 'Community Medicine', 'Health Policy', 'Research Methods'],
      startDate: '2024-01-15',
      applicationDeadline: '2023-12-01'
    },
    {
      id: 4,
      name: 'Laboratory Sciences',
      code: 'LS',
      level: 'Undergraduate',
      duration: '3 years',
      status: 'Active',
      totalStudents: 378,
      tuitionFee: 'K22,000',
      description: 'Medical laboratory sciences program training students in diagnostic testing and analysis.',
      requirements: 'Grade 12 Certificate with Chemistry, Biology, and Mathematics',
      subjects: ['Clinical Chemistry', 'Microbiology', 'Hematology', 'Immunology', 'Laboratory Management'],
      startDate: '2024-01-15',
      applicationDeadline: '2023-12-01'
    },
    {
      id: 5,
      name: 'Pharmacy Technology',
      code: 'PT',
      level: 'Certificate',
      duration: '2 years',
      status: 'Active',
      totalStudents: 289,
      tuitionFee: 'K15,000',
      description: 'Pharmacy technology program preparing students for pharmaceutical practice and drug dispensing.',
      requirements: 'Grade 12 Certificate with Chemistry and Mathematics',
      subjects: ['Pharmacology', 'Pharmaceutical Chemistry', 'Drug Dispensing', 'Pharmacy Law', 'Patient Counseling'],
      startDate: '2024-01-15',
      applicationDeadline: '2023-12-01'
    },
    {
      id: 6,
      name: 'Physiotherapy',
      code: 'PHYSIO',
      level: 'Undergraduate',
      duration: '4 years',
      status: 'Under Review',
      totalStudents: 211,
      tuitionFee: 'K28,000',
      description: 'Physiotherapy program focusing on rehabilitation and physical therapy techniques.',
      requirements: 'Grade 12 Certificate with Biology, Chemistry, Physics, and Mathematics',
      subjects: ['Human Anatomy', 'Exercise Physiology', 'Rehabilitation Medicine', 'Biomechanics', 'Clinical Practice'],
      startDate: '2024-09-01',
      applicationDeadline: '2024-07-01'
    }
  ];

  const levels = ['all', 'Undergraduate', 'Certificate', 'Diploma', 'Postgraduate'];
  const statuses = ['all', 'Active', 'Under Review', 'Suspended', 'Discontinued'];

  const filteredPrograms = programs.filter(program => {
    const matchesSearch = program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = selectedLevel === 'all' || program.level === selectedLevel;
    const matchesStatus = selectedStatus === 'all' || program.status === selectedStatus;
    return matchesSearch && matchesLevel && matchesStatus;
  });

  const stats = [
    { label: 'Total Programs', value: programs.length, color: 'bg-blue-500' },
    { label: 'Active Programs', value: programs.filter(p => p.status === 'Active').length, color: 'bg-green-500' },
    { label: 'Total Students', value: programs.reduce((sum, p) => sum + p.totalStudents, 0).toLocaleString(), color: 'bg-purple-500' },
    { label: 'Under Review', value: programs.filter(p => p.status === 'Under Review').length, color: 'bg-yellow-500' }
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
              <AcademicCapIcon className="h-8 w-8 text-purple-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Programs Management</h1>
            </div>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-purple-700 transition-colors">
              <PlusIcon className="h-5 w-5 mr-2" />
              Add New Program
            </button>
          </div>
          <p className="text-gray-600">Manage academic programs, curricula, and enrollment requirements.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <AcademicCapIcon className="h-6 w-6 text-white" />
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
                placeholder="Search programs by name or code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Level Filter */}
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-5 w-5 text-gray-400" />
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {levels.map(level => (
                  <option key={level} value={level}>
                    {level === 'all' ? 'All Levels' : level}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-2">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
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
            Showing {filteredPrograms.length} of {programs.length} programs
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredPrograms.map((program) => (
            <div key={program.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              {/* Program Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <AcademicCapIcon className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold text-gray-900">{program.name}</h3>
                    <p className="text-sm text-gray-500">Code: {program.code}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  program.status === 'Active' 
                    ? 'bg-green-100 text-green-800'
                    : program.status === 'Under Review'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {program.status}
                </span>
              </div>

              {/* Program Info */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-600">
                    <ClockIcon className="h-4 w-4 mr-2" />
                    <span>{program.duration} • {program.level}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CurrencyDollarIcon className="h-4 w-4 mr-2" />
                    <span>{program.tuitionFee}</span>
                  </div>
                </div>
                
                <div className="flex items-center text-sm text-gray-600">
                  <UserGroupIcon className="h-4 w-4 mr-2" />
                  <span>{program.totalStudents} enrolled students</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {program.description}
              </p>

              {/* Key Subjects */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-900 mb-2">Key Subjects:</p>
                <div className="flex flex-wrap gap-1">
                  {program.subjects.slice(0, 3).map((subject, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                      {subject}
                    </span>
                  ))}
                  {program.subjects.length > 3 && (
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                      +{program.subjects.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Important Dates */}
              <div className="text-xs text-gray-500 mb-4">
                <p>Start Date: {new Date(program.startDate).toLocaleDateString()}</p>
                <p>Application Deadline: {new Date(program.applicationDeadline).toLocaleDateString()}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button className="flex-1 bg-purple-600 text-white text-sm py-2 px-3 rounded-md hover:bg-purple-700 transition-colors flex items-center justify-center">
                  <EyeIcon className="h-4 w-4 mr-1" />
                  View Details
                </button>
                <button className="flex-1 bg-blue-600 text-white text-sm py-2 px-3 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center">
                  <PencilSquareIcon className="h-4 w-4 mr-1" />
                  Edit
                </button>
                <button className="bg-red-600 text-white text-sm py-2 px-3 rounded-md hover:bg-red-700 transition-colors">
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredPrograms.length === 0 && (
          <div className="text-center py-12">
            <AcademicCapIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No programs found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
