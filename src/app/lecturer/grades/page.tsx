'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  ChartBarIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  AcademicCapIcon,
  UserGroupIcon,
  PencilIcon,
  EyeIcon,
  DocumentArrowDownIcon
} from '@heroicons/react/24/outline';

export default function Grades() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedAssignment, setSelectedAssignment] = useState('all');

  const grades = [
    {
      id: 1,
      studentName: 'Sarah Mwamba',
      studentId: 'LHI2024001',
      class: 'NURS 101',
      assignment: 'Human Anatomy Quiz',
      score: 85,
      maxScore: 100,
      submittedDate: '2024-03-15',
      gradedDate: '2024-03-16',
      status: 'Graded',
      feedback: 'Good understanding of skeletal system, needs improvement on muscular system.'
    },
    {
      id: 2,
      studentName: 'John Banda',
      studentId: 'LHI2024002',
      class: 'NURS 201',
      assignment: 'Pharmacology Case Study',
      score: 92,
      maxScore: 100,
      submittedDate: '2024-03-18',
      gradedDate: '2024-03-19',
      status: 'Graded',
      feedback: 'Excellent analysis of drug interactions and patient care considerations.'
    },
    {
      id: 3,
      studentName: 'Mary Tembo',
      studentId: 'LHI2024003',
      class: 'NURS 301',
      assignment: 'Clinical Practice Report',
      score: 78,
      maxScore: 100,
      submittedDate: '2024-03-14',
      gradedDate: '2024-03-15',
      status: 'Graded',
      feedback: 'Good reflection on clinical experience, could provide more specific examples.'
    },
    {
      id: 4,
      studentName: 'Peter Zulu',
      studentId: 'LHI2024004',
      class: 'NURS 401',
      assignment: 'Medical Ethics Essay',
      score: null,
      maxScore: 100,
      submittedDate: '2024-03-20',
      gradedDate: null,
      status: 'Pending',
      feedback: null
    },
    {
      id: 5,
      studentName: 'Grace Phiri',
      studentId: 'LHI2024005',
      class: 'NURS 101',
      assignment: 'Human Anatomy Quiz',
      score: 88,
      maxScore: 100,
      submittedDate: '2024-03-15',
      gradedDate: '2024-03-16',
      status: 'Graded',
      feedback: 'Strong performance overall, particularly in nervous system section.'
    }
  ];

  const classes = ['all', 'NURS 101', 'NURS 201', 'NURS 301', 'NURS 401'];
  const assignments = ['all', 'Human Anatomy Quiz', 'Pharmacology Case Study', 'Clinical Practice Report', 'Medical Ethics Essay'];

  const filteredGrades = grades.filter(grade => {
    const matchesSearch = grade.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         grade.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         grade.assignment.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === 'all' || grade.class === selectedClass;
    const matchesAssignment = selectedAssignment === 'all' || grade.assignment === selectedAssignment;
    return matchesSearch && matchesClass && matchesAssignment;
  });

  const getGradeColor = (score: number | null, maxScore: number) => {
    if (score === null) return 'text-gray-500';
    const percentage = (score / maxScore) * 100;
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-blue-600';
    if (percentage >= 70) return 'text-yellow-600';
    if (percentage >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const getGradeLetter = (score: number | null, maxScore: number) => {
    if (score === null) return 'N/A';
    const percentage = (score / maxScore) * 100;
    if (percentage >= 90) return 'A';
    if (percentage >= 80) return 'B';
    if (percentage >= 70) return 'C';
    if (percentage >= 60) return 'D';
    return 'F';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Graded':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Late':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateClassStats = () => {
    const gradedItems = filteredGrades.filter(g => g.status === 'Graded' && g.score !== null);
    if (gradedItems.length === 0) return { average: 0, highest: 0, lowest: 0 };
    
    const scores = gradedItems.map(g => (g.score! / g.maxScore) * 100);
    const average = scores.reduce((a, b) => a + b, 0) / scores.length;
    const highest = Math.max(...scores);
    const lowest = Math.min(...scores);
    
    return { average: Math.round(average), highest: Math.round(highest), lowest: Math.round(lowest) };
  };

  const stats = calculateClassStats();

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
            <ChartBarIcon className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Grades</h1>
          </div>
          <p className="text-gray-600">
            Manage and track student grades across all assignments and classes.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <ChartBarIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Class Average</p>
                <p className="text-2xl font-bold text-gray-900">{stats.average}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <AcademicCapIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Highest Score</p>
                <p className="text-2xl font-bold text-gray-900">{stats.highest}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-orange-100 p-3 rounded-lg">
                <UserGroupIcon className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Lowest Score</p>
                <p className="text-2xl font-bold text-gray-900">{stats.lowest}%</p>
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
                placeholder="Search by student name, ID, or assignment..."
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

            {/* Assignment Filter */}
            <div>
              <select
                value={selectedAssignment}
                onChange={(e) => setSelectedAssignment(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {assignments.map(assignment => (
                  <option key={assignment} value={assignment}>
                    {assignment === 'all' ? 'All Assignments' : assignment}
                  </option>
                ))}
              </select>
            </div>

            {/* Export Button */}
            <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors flex items-center space-x-2">
              <DocumentArrowDownIcon className="h-5 w-5" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredGrades.length} of {grades.length} grade entries
          </p>
        </div>

        {/* Grades Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Class
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assignment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Grade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredGrades.map((grade) => (
                  <tr key={grade.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{grade.studentName}</div>
                        <div className="text-sm text-gray-500">{grade.studentId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {grade.class}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{grade.assignment}</div>
                      <div className="text-sm text-gray-500">
                        Submitted: {new Date(grade.submittedDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`text-sm font-medium ${getGradeColor(grade.score, grade.maxScore)}`}>
                        {grade.score !== null ? `${grade.score}/${grade.maxScore}` : 'Not graded'}
                      </div>
                      {grade.score !== null && (
                        <div className="text-xs text-gray-500">
                          {Math.round((grade.score / grade.maxScore) * 100)}%
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-lg font-bold ${getGradeColor(grade.score, grade.maxScore)}`}>
                        {getGradeLetter(grade.score, grade.maxScore)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(grade.status)}`}>
                        {grade.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <EyeIcon className="h-4 w-4 inline mr-1" />
                        View
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <PencilIcon className="h-4 w-4 inline mr-1" />
                        {grade.status === 'Pending' ? 'Grade' : 'Edit'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* No Results */}
        {filteredGrades.length === 0 && (
          <div className="text-center py-12">
            <ChartBarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No grades found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
