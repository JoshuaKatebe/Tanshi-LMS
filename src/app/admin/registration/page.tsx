'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  UserPlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon,
  EyeIcon,
  PencilSquareIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

export default function AdminRegistration() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const applications = [
    {
      id: 1,
      applicantName: 'Alice Mwanza',
      email: 'a.mwanza@email.com',
      phone: '+260 97 123 4567',
      program: 'Bachelor of Nursing',
      applicationDate: '2024-01-10',
      status: 'Pending Review',
      grade12Results: '45 points',
      documents: ['Grade 12 Certificate', 'Birth Certificate', 'Medical Report'],
      intake: 'January 2024',
      guardianName: 'Mrs. Ruth Mwanza',
      guardianPhone: '+260 97 111 1111'
    },
    {
      id: 2,
      applicantName: 'David Chirwa',
      email: 'd.chirwa@email.com',
      phone: '+260 97 234 5678',
      program: 'Clinical Medicine',
      applicationDate: '2024-01-12',
      status: 'Approved',
      grade12Results: '52 points',
      documents: ['Grade 12 Certificate', 'Birth Certificate', 'Medical Report', 'Police Clearance'],
      intake: 'January 2024',
      guardianName: 'Mr. Joseph Chirwa',
      guardianPhone: '+260 97 222 2222'
    },
    {
      id: 3,
      applicantName: 'Grace Mvula',
      email: 'g.mvula@email.com',
      phone: '+260 97 345 6789',
      program: 'Community Health',
      applicationDate: '2024-01-08',
      status: 'Rejected',
      grade12Results: '28 points',
      documents: ['Grade 12 Certificate', 'Birth Certificate'],
      intake: 'January 2024',
      guardianName: 'Mrs. Mary Mvula',
      guardianPhone: '+260 97 333 3333'
    },
    {
      id: 4,
      applicantName: 'Emmanuel Sakala',
      email: 'e.sakala@email.com',
      phone: '+260 97 456 7890',
      program: 'Laboratory Sciences',
      applicationDate: '2024-01-15',
      status: 'Under Review',
      grade12Results: '41 points',
      documents: ['Grade 12 Certificate', 'Birth Certificate', 'Medical Report'],
      intake: 'January 2024',
      guardianName: 'Mr. Charles Sakala',
      guardianPhone: '+260 97 444 4444'
    },
    {
      id: 5,
      applicantName: 'Faith Mulenga',
      email: 'f.mulenga@email.com',
      phone: '+260 97 567 8901',
      program: 'Pharmacy Technology',
      applicationDate: '2024-01-18',
      status: 'Approved',
      grade12Results: '38 points',
      documents: ['Grade 12 Certificate', 'Birth Certificate', 'Medical Report'],
      intake: 'January 2024',
      guardianName: 'Mrs. Joyce Mulenga',
      guardianPhone: '+260 97 555 5555'
    },
    {
      id: 6,
      applicantName: 'Kennedy Phiri',
      email: 'k.phiri@email.com',
      phone: '+260 97 678 9012',
      program: 'Physiotherapy',
      applicationDate: '2024-01-20',
      status: 'Pending Review',
      grade12Results: '47 points',
      documents: ['Grade 12 Certificate', 'Birth Certificate'],
      intake: 'January 2024',
      guardianName: 'Mr. Daniel Phiri',
      guardianPhone: '+260 97 666 6666'
    }
  ];

  const programs = ['all', 'Bachelor of Nursing', 'Clinical Medicine', 'Community Health', 'Laboratory Sciences', 'Pharmacy Technology', 'Physiotherapy'];
  const statuses = ['all', 'Pending Review', 'Under Review', 'Approved', 'Rejected', 'Enrolled'];

  const filteredApplications = applications.filter(application => {
    const matchesSearch = application.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         application.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProgram = selectedProgram === 'all' || application.program === selectedProgram;
    const matchesStatus = selectedStatus === 'all' || application.status === selectedStatus;
    return matchesSearch && matchesProgram && matchesStatus;
  });

  const stats = [
    { label: 'Total Applications', value: applications.length, color: 'bg-blue-500' },
    { label: 'Pending Review', value: applications.filter(a => a.status === 'Pending Review').length, color: 'bg-yellow-500' },
    { label: 'Approved', value: applications.filter(a => a.status === 'Approved').length, color: 'bg-green-500' },
    { label: 'Rejected', value: applications.filter(a => a.status === 'Rejected').length, color: 'bg-red-500' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      case 'Pending Review':
        return 'bg-yellow-100 text-yellow-800';
      case 'Under Review':
        return 'bg-blue-100 text-blue-800';
      case 'Enrolled':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved':
        return <CheckCircleIcon className="h-4 w-4 text-green-600" />;
      case 'Rejected':
        return <XCircleIcon className="h-4 w-4 text-red-600" />;
      case 'Pending Review':
      case 'Under Review':
        return <ClockIcon className="h-4 w-4 text-yellow-600" />;
      case 'Enrolled':
        return <CheckCircleIcon className="h-4 w-4 text-purple-600" />;
      default:
        return <ClockIcon className="h-4 w-4 text-gray-600" />;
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
              <UserPlusIcon className="h-8 w-8 text-indigo-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Registration Management</h1>
            </div>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-indigo-700 transition-colors">
              <PlusIcon className="h-5 w-5 mr-2" />
              New Application
            </button>
          </div>
          <p className="text-gray-600">Manage student applications and registration processes.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <UserPlusIcon className="h-6 w-6 text-white" />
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
                placeholder="Search applications by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Program Filter */}
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-5 w-5 text-gray-400" />
              <select
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
            Showing {filteredApplications.length} of {applications.length} applications
          </p>
        </div>

        {/* Applications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredApplications.map((application) => (
            <div key={application.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              {/* Application Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                    <span className="text-indigo-800 font-semibold text-lg">
                      {application.applicantName.charAt(0)}
                    </span>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold text-gray-900">{application.applicantName}</h3>
                    <p className="text-sm text-gray-500">{application.email}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  {getStatusIcon(application.status)}
                  <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(application.status)}`}>
                    {application.status}
                  </span>
                </div>
              </div>

              {/* Application Details */}
              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-900">Program Applied:</p>
                  <p className="text-sm text-gray-600">{application.program}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Grade 12 Results:</p>
                    <p className="text-sm text-gray-600">{application.grade12Results}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Intake:</p>
                    <p className="text-sm text-gray-600">{application.intake}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900">Contact:</p>
                  <p className="text-sm text-gray-600">{application.phone}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900">Guardian:</p>
                  <p className="text-sm text-gray-600">{application.guardianName} ({application.guardianPhone})</p>
                </div>
              </div>

              {/* Documents Status */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-900 mb-2">Documents Submitted:</p>
                <div className="flex flex-wrap gap-1">
                  {application.documents.map((doc, index) => (
                    <span key={index} className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded">
                      {doc}
                    </span>
                  ))}
                </div>
              </div>

              {/* Application Date */}
              <div className="text-xs text-gray-500 mb-4">
                <p>Applied: {new Date(application.applicationDate).toLocaleDateString()}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button className="flex-1 bg-indigo-600 text-white text-sm py-2 px-3 rounded-md hover:bg-indigo-700 transition-colors flex items-center justify-center">
                  <EyeIcon className="h-4 w-4 mr-1" />
                  View Details
                </button>
                <button className="flex-1 bg-blue-600 text-white text-sm py-2 px-3 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center">
                  <PencilSquareIcon className="h-4 w-4 mr-1" />
                  Process
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredApplications.length === 0 && (
          <div className="text-center py-12">
            <UserPlusIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No applications found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
