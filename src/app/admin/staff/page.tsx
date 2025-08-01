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
  TrashIcon,
  EnvelopeIcon,
  PhoneIcon
} from '@heroicons/react/24/outline';

export default function AdminStaff() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const staff = [
    {
      id: 1,
      name: 'Dr. Sarah Chanda',
      email: 's.chanda@lhi.edu.zm',
      employeeId: 'LHI-ST-001',
      department: 'Nursing',
      position: 'Senior Lecturer',
      phone: '+260 97 111 2222',
      status: 'Active',
      joinDate: '2020-01-15',
      salary: 'K15,000',
      qualifications: 'PhD in Nursing',
      experience: '8 years'
    },
    {
      id: 2,
      name: 'Dr. Michael Banda',
      email: 'm.banda@lhi.edu.zm',
      employeeId: 'LHI-ST-002',
      department: 'Clinical Medicine',
      position: 'Head of Department',
      phone: '+260 97 222 3333',
      status: 'Active',
      joinDate: '2018-03-20',
      salary: 'K20,000',
      qualifications: 'MD, MMED',
      experience: '12 years'
    },
    {
      id: 3,
      name: 'Mrs. Grace Mwila',
      email: 'g.mwila@lhi.edu.zm',
      employeeId: 'LHI-ST-003',
      department: 'Administration',
      position: 'Registrar',
      phone: '+260 97 333 4444',
      status: 'Active',
      joinDate: '2019-06-10',
      salary: 'K12,000',
      qualifications: 'MBA in Education',
      experience: '10 years'
    },
    {
      id: 4,
      name: 'Mr. James Tembo',
      email: 'j.tembo@lhi.edu.zm',
      employeeId: 'LHI-ST-004',
      department: 'Laboratory Sciences',
      position: 'Lecturer',
      phone: '+260 97 444 5555',
      status: 'Active',
      joinDate: '2021-02-01',
      salary: 'K10,000',
      qualifications: 'MSc in Medical Laboratory Sciences',
      experience: '6 years'
    },
    {
      id: 5,
      name: 'Dr. Mary Phiri',
      email: 'm.phiri@lhi.edu.zm',
      employeeId: 'LHI-ST-005',
      department: 'Community Health',
      position: 'Lecturer',
      phone: '+260 97 555 6666',
      status: 'On Leave',
      joinDate: '2020-08-15',
      salary: 'K11,000',
      qualifications: 'PhD in Public Health',
      experience: '7 years'
    },
    {
      id: 6,
      name: 'Mr. Peter Zulu',
      email: 'p.zulu@lhi.edu.zm',
      employeeId: 'LHI-ST-006',
      department: 'Finance',
      position: 'Finance Officer',
      phone: '+260 97 666 7777',
      status: 'Active',
      joinDate: '2022-01-10',
      salary: 'K9,000',
      qualifications: 'Bachelor of Accounting',
      experience: '4 years'
    }
  ];

  const departments = ['all', 'Nursing', 'Clinical Medicine', 'Administration', 'Laboratory Sciences', 'Community Health', 'Finance', 'Library', 'IT'];
  const statuses = ['all', 'Active', 'On Leave', 'Suspended', 'Terminated'];

  const filteredStaff = staff.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || member.department === selectedDepartment;
    const matchesStatus = selectedStatus === 'all' || member.status === selectedStatus;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const stats = [
    { label: 'Total Staff', value: staff.length, color: 'bg-blue-500' },
    { label: 'Active Staff', value: staff.filter(s => s.status === 'Active').length, color: 'bg-green-500' },
    { label: 'On Leave', value: staff.filter(s => s.status === 'On Leave').length, color: 'bg-yellow-500' },
    { label: 'Departments', value: new Set(staff.map(s => s.department)).size, color: 'bg-purple-500' }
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
              <UserGroupIcon className="h-8 w-8 text-green-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Staff Management</h1>
            </div>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition-colors">
              <PlusIcon className="h-5 w-5 mr-2" />
              Add New Staff
            </button>
          </div>
          <p className="text-gray-600">Manage staff members, their roles, and employment information.</p>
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
                placeholder="Search staff by name, email, or employee ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Department Filter */}
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-5 w-5 text-gray-400" />
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-2">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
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
            Showing {filteredStaff.length} of {staff.length} staff members
          </p>
        </div>

        {/* Staff Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStaff.map((member) => (
            <div key={member.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              {/* Staff Avatar and Basic Info */}
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-800 font-semibold text-lg">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-gray-500">{member.employeeId}</p>
                </div>
              </div>

              {/* Position and Department */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-900">{member.position}</p>
                <p className="text-sm text-gray-600">{member.department} Department</p>
              </div>

              {/* Contact Information */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <EnvelopeIcon className="h-4 w-4 mr-2" />
                  <span className="truncate">{member.email}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <PhoneIcon className="h-4 w-4 mr-2" />
                  <span>{member.phone}</span>
                </div>
              </div>

              {/* Status and Salary */}
              <div className="flex items-center justify-between mb-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  member.status === 'Active' 
                    ? 'bg-green-100 text-green-800'
                    : member.status === 'On Leave'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {member.status}
                </span>
                <span className="text-sm font-medium text-gray-900">{member.salary}</span>
              </div>

              {/* Additional Info */}
              <div className="text-xs text-gray-500 mb-4">
                <p>Joined: {new Date(member.joinDate).toLocaleDateString()}</p>
                <p>Experience: {member.experience}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button className="flex-1 bg-green-600 text-white text-sm py-2 px-3 rounded-md hover:bg-green-700 transition-colors flex items-center justify-center">
                  <EyeIcon className="h-4 w-4 mr-1" />
                  View
                </button>
                <button className="flex-1 bg-blue-600 text-white text-sm py-2 px-3 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center">
                  <PencilSquareIcon className="h-4 w-4 mr-1" />
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredStaff.length === 0 && (
          <div className="text-center py-12">
            <UserGroupIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No staff members found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
