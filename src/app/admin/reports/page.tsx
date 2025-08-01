'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  ChartBarIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

export default function AdminReports() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const reports = [
    {
      id: 1,
      title: 'Student Enrollment Trends',
      category: 'Students',
      author: 'Admin',
      dateGenerated: '2025-07-20',
      fileLink: '/reports/student-enrollment-trends.pdf'
    },
    {
      id: 2,
      title: 'Financial Performance Q2 2025',
      category: 'Finances',
      author: 'Finance Dept',
      dateGenerated: '2025-07-18',
      fileLink: '/reports/financial-performance-q2-2025.pdf'
    },
    {
      id: 3,
      title: 'Program Graduation Rates 2024',
      category: 'Programs',
      author: 'Programs Coordinator',
      dateGenerated: '2025-05-15',
      fileLink: '/reports/program-graduation-rates-2024.pdf'
    },
    {
      id: 4,
      title: 'Intake Analysis 2025',
      category: 'Intakes',
      author: 'Admissions Office',
      dateGenerated: '2025-06-10',
      fileLink: '/reports/intake-analysis-2025.pdf'
    },
    {
      id: 5,
      title: 'Staff Performance Review 2024',
      category: 'Staff',
      author: 'HR Dept',
      dateGenerated: '2025-04-30',
      fileLink: '/reports/staff-performance-review-2024.pdf'
    }
  ];

  const categories = ['all', 'Students', 'Finances', 'Programs', 'Intakes', 'Staff', 'General'];

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || report.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
              <ChartBarIcon className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Reports Management</h1>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition-colors">
              <EyeIcon className="h-5 w-5 mr-2" />
              Generate New Report
            </button>
          </div>
          <p className="text-gray-600">Access various reports related to different aspects of the institution.</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search reports by title..."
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
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredReports.length} of {reports.length} reports
          </p>
        </div>

        {/* Reports List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredReports.map((report) => (
            <div key={report.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              {/* Report Info */}
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
                <p className="text-sm text-gray-600">Category: {report.category}</p>
              </div>
              
              {/* Meta Information */}
              <div className="flex justify-between text-sm text-gray-600 mb-4">
                <span>Author: {report.author}</span>
                <span>Date Generated: {new Date(report.dateGenerated).toLocaleDateString()}</span>
              </div>

              {/* Action Button */}
              <a href={report.fileLink} className="bg-gray-100 text-blue-600 text-sm py-2 px-3 rounded-md hover:bg-blue-50 transition-colors inline-flex items-center">
                <EyeIcon className="h-4 w-4 mr-1" />
                View Report
              </a>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredReports.length === 0 && (
          <div className="text-center py-12">
            <ChartBarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No reports found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
