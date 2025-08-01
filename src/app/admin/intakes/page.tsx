'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  ClipboardDocumentListIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon,
  EyeIcon,
  PencilSquareIcon,
  TrashIcon,
  CalendarDaysIcon,
  UserGroupIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

export default function AdminIntakes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const intakes = [
    {
      id: 1,
      name: 'January 2025 Intake',
      year: 2025,
      semester: 'January',
      status: 'Active',
      startDate: '2025-01-15',
      endDate: '2024-05-15',
      applicationDeadline: '2023-12-15',
      totalApplications: 1250,
      acceptedApplications: 892,
      availablePrograms: ['Bachelor of Nursing', 'Clinical Medicine', 'Community Health', 'Laboratory Sciences'],
      capacity: 1000,
      registrationFee: 'K500'
    },
    {
      id: 2,
      name: 'September 2025 Intake',
      year: 2025,
      semester: 'September',
      status: 'Open for Applications',
      startDate: '2025-09-02',
      endDate: '2025-01-15',
      applicationDeadline: '2025-07-30',
      totalApplications: 654,
      acceptedApplications: 0,
      availablePrograms: ['Bachelor of Nursing', 'Physiotherapy', 'Pharmacy Technology'],
      capacity: 800,
      registrationFee: 'K500'
    },
    {
      id: 3,
      name: 'January 2025 Intake',
      year: 2025,
      semester: 'January',
      status: 'Planning',
      startDate: '2025-01-20',
      endDate: '2025-05-20',
      applicationDeadline: '2024-12-20',
      totalApplications: 0,
      acceptedApplications: 0,
      availablePrograms: ['Bachelor of Nursing', 'Clinical Medicine', 'Community Health', 'Laboratory Sciences', 'Physiotherapy'],
      capacity: 1200,
      registrationFee: 'K600'
    },
    {
      id: 4,
      name: 'September 2023 Intake',
      year: 2023,
      semester: 'September',
      status: 'Completed',
      startDate: '2023-09-04',
      endDate: '2024-01-12',
      applicationDeadline: '2023-07-30',
      totalApplications: 1100,
      acceptedApplications: 756,
      availablePrograms: ['Bachelor of Nursing', 'Clinical Medicine', 'Pharmacy Technology'],
      capacity: 850,
      registrationFee: 'K450'
    },
    {
      id: 5,
      name: 'January 2023 Intake',
      year: 2023,
      semester: 'January',
      status: 'Completed',
      startDate: '2023-01-16',
      endDate: '2023-05-19',
      applicationDeadline: '2022-12-15',
      totalApplications: 980,
      acceptedApplications: 687,
      availablePrograms: ['Bachelor of Nursing', 'Clinical Medicine', 'Community Health'],
      capacity: 750,
      registrationFee: 'K450'
    }
  ];

  const years = ['all', ...Array.from(new Set(intakes.map(intake => intake.year))).sort((a, b) => Number(b) - Number(a))
];
  const statuses = ['all', 'Planning', 'Open for Applications', 'Active', 'Completed', 'Cancelled'];

  const filteredIntakes = intakes.filter(intake => {
    const matchesSearch = intake.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         intake.semester.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesYear = selectedYear === 'all' || intake.year.toString() === selectedYear;
    const matchesStatus = selectedStatus === 'all' || intake.status === selectedStatus;
    return matchesSearch && matchesYear && matchesStatus;
  });

  const stats = [
    { label: 'Total Intakes', value: intakes.length, color: 'bg-blue-500' },
    { label: 'Active Intakes', value: intakes.filter(i => i.status === 'Active').length, color: 'bg-green-500' },
    { label: 'Total Applications', value: intakes.reduce((sum, i) => sum + i.totalApplications, 0).toLocaleString(), color: 'bg-purple-500' },
    { label: 'Open Applications', value: intakes.filter(i => i.status === 'Open for Applications').length, color: 'bg-yellow-500' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Open for Applications':
        return 'bg-blue-100 text-blue-800';
      case 'Planning':
        return 'bg-yellow-100 text-yellow-800';
      case 'Completed':
        return 'bg-gray-100 text-gray-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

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
              <ClipboardDocumentListIcon className="h-8 w-8 text-orange-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Intakes Management</h1>
            </div>
            <button className="bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-orange-700 transition-colors">
              <PlusIcon className="h-5 w-5 mr-2" />
              Create New Intake
            </button>
          </div>
          <p className="text-gray-600">Manage student intake periods, applications, and enrollment cycles.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <ClipboardDocumentListIcon className="h-6 w-6 text-white" />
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
                placeholder="Search intakes by name or semester..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Year Filter */}
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-5 w-5 text-gray-400" />
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {years.map(year => (
                  <option key={year} value={year}>
                    {year === 'all' ? 'All Years' : year}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-2">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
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
            Showing {filteredIntakes.length} of {intakes.length} intakes
          </p>
        </div>

        {/* Intakes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredIntakes.map((intake) => (
            <div key={intake.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              {/* Intake Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <ClipboardDocumentListIcon className="h-6 w-6 text-orange-600" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold text-gray-900">{intake.name}</h3>
                    <p className="text-sm text-gray-500">{intake.semester} {intake.year}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(intake.status)}`}>
                  {intake.status}
                </span>
              </div>

              {/* Intake Info */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-600">
                    <CalendarDaysIcon className="h-4 w-4 mr-2" />
                    <span>Start: {new Date(intake.startDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CalendarDaysIcon className="h-4 w-4 mr-2" />
                    <span>End: {new Date(intake.endDate).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="flex items-center text-sm text-gray-600">
                  <span className="font-medium">Application Deadline:</span>
                  <span className="ml-2">{new Date(intake.applicationDeadline).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Applications Statistics */}
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{intake.totalApplications}</p>
                    <p className="text-xs text-gray-600">Total Applications</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{intake.acceptedApplications}</p>
                    <p className="text-xs text-gray-600">Accepted</p>
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <p className="text-sm text-gray-600">
                    Capacity: {intake.capacity} | Fee: {intake.registrationFee}
                  </p>
                </div>
              </div>

              {/* Available Programs */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-900 mb-2">Available Programs:</p>
                <div className="flex flex-wrap gap-1">
                  {intake.availablePrograms.slice(0, 2).map((program, index) => (
                    <span key={index} className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded">
                      {program}
                    </span>
                  ))}
                  {intake.availablePrograms.length > 2 && (
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                      +{intake.availablePrograms.length - 2} more
                    </span>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              {intake.capacity > 0 && (
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Enrollment Progress</span>
                    <span>{Math.round((intake.acceptedApplications / intake.capacity) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-orange-600 h-2 rounded-full" 
                      style={{ width: `${Math.min((intake.acceptedApplications / intake.capacity) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button className="flex-1 bg-orange-600 text-white text-sm py-2 px-3 rounded-md hover:bg-orange-700 transition-colors flex items-center justify-center">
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
        {filteredIntakes.length === 0 && (
          <div className="text-center py-12">
            <ClipboardDocumentListIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No intakes found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
