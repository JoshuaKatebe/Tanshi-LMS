'use client';

import Sidebar from '@/components/Sidebar';
import { 
  ChartBarIcon, 
  DocumentTextIcon,
  TrophyIcon,
  CalendarIcon,
  ArrowDownTrayIcon
} from '@heroicons/react/24/outline';

export default function StudentResults() {
  const semesters = [
    {
      id: 1,
      name: 'Semester 1 - 2024',
      year: '2024',
      gpa: 3.8,
      status: 'completed',
      courses: [
        { name: 'Human Anatomy', code: 'NURS 101', credits: 4, grade: 'A-', points: 3.7 },
        { name: 'Pharmacology', code: 'NURS 201', credits: 3, grade: 'B+', points: 3.3 },
        { name: 'Clinical Practice', code: 'NURS 301', credits: 4, grade: 'A', points: 4.0 },
        { name: 'Medical Ethics', code: 'NURS 401', credits: 2, grade: 'A-', points: 3.7 },
        { name: 'Health Psychology', code: 'NURS 151', credits: 3, grade: 'B+', points: 3.3 }
      ]
    },
    {
      id: 2,
      name: 'Semester 2 - 2023',
      year: '2023',
      gpa: 3.6,
      status: 'completed',
      courses: [
        { name: 'Pathophysiology', code: 'NURS 102', credits: 4, grade: 'B+', points: 3.3 },
        { name: 'Nursing Fundamentals', code: 'NURS 103', credits: 4, grade: 'A', points: 4.0 },
        { name: 'Microbiology', code: 'NURS 104', credits: 3, grade: 'B', points: 3.0 },
        { name: 'Communication Skills', code: 'NURS 105', credits: 2, grade: 'A-', points: 3.7 },
        { name: 'Health Assessment', code: 'NURS 106', credits: 3, grade: 'A-', points: 3.7 }
      ]
    }
  ];

  const overallStats = {
    totalCredits: 32,
    cumulativeGPA: 3.7,
    totalCourses: 10,
    rank: 15,
    totalStudents: 156
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'text-green-600 bg-green-100';
    if (grade.startsWith('B')) return 'text-blue-600 bg-blue-100';
    if (grade.startsWith('C')) return 'text-yellow-600 bg-yellow-100';
    return 'text-gray-600 bg-gray-100';
  };

  const downloadTranscript = () => {
    // In a real app, this would generate and download a PDF
    alert('Transcript download would start here (PDF generation not implemented in demo)');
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
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Academic Results</h1>
              <p className="text-gray-600">View your grades and academic performance</p>
            </div>
            <button
              onClick={downloadTranscript}
              className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
              Download Transcript
            </button>
          </div>
        </div>

        {/* Overall Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-purple-500 p-3 rounded-lg">
                <ChartBarIcon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Cumulative GPA</p>
                <p className="text-2xl font-bold text-gray-900">{overallStats.cumulativeGPA}</p>
                <p className="text-xs text-gray-500">Out of 4.0</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-blue-500 p-3 rounded-lg">
                <DocumentTextIcon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Credits</p>
                <p className="text-2xl font-bold text-gray-900">{overallStats.totalCredits}</p>
                <p className="text-xs text-gray-500">{overallStats.totalCourses} courses</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-green-500 p-3 rounded-lg">
                <TrophyIcon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Class Rank</p>
                <p className="text-2xl font-bold text-gray-900">#{overallStats.rank}</p>
                <p className="text-xs text-gray-500">of {overallStats.totalStudents} students</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-yellow-500 p-3 rounded-lg">
                <CalendarIcon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Academic Year</p>
                <p className="text-2xl font-bold text-gray-900">2024</p>
                <p className="text-xs text-gray-500">Year 2 Student</p>
              </div>
            </div>
          </div>
        </div>

        {/* Semester Results */}
        <div className="space-y-8">
          {semesters.map((semester) => (
            <div key={semester.id} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{semester.name}</h2>
                  <p className="text-gray-600">Semester GPA: {semester.gpa}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  semester.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {semester.status === 'completed' ? 'Completed' : 'In Progress'}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Course</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Code</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Credits</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Grade</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900">Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {semester.courses.map((course, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <p className="font-medium text-gray-900">{course.name}</p>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{course.code}</td>
                        <td className="py-3 px-4 text-center text-gray-600">{course.credits}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(course.grade)}`}>
                            {course.grade}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center font-medium text-gray-900">
                          {course.points}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-gray-200 bg-gray-50">
                      <td colSpan={2} className="py-3 px-4 font-semibold text-gray-900">
                        Semester Total
                      </td>
                      <td className="py-3 px-4 text-center font-semibold text-gray-900">
                        {semester.courses.reduce((sum, course) => sum + course.credits, 0)}
                      </td>
                      <td className="py-3 px-4 text-center font-semibold text-gray-900">
                        GPA: {semester.gpa}
                      </td>
                      <td className="py-3 px-4 text-center font-semibold text-gray-900">
                        {(semester.courses.reduce((sum, course) => sum + (course.points * course.credits), 0) / 
                          semester.courses.reduce((sum, course) => sum + course.credits, 0)).toFixed(1)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* Grade Legend */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Grading Scale</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="bg-green-100 text-green-800 px-3 py-2 rounded-lg mb-2">A</div>
              <p className="text-sm text-gray-600">90-100%</p>
              <p className="text-xs text-gray-500">4.0 points</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 text-green-800 px-3 py-2 rounded-lg mb-2">A-</div>
              <p className="text-sm text-gray-600">87-89%</p>
              <p className="text-xs text-gray-500">3.7 points</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg mb-2">B+</div>
              <p className="text-sm text-gray-600">83-86%</p>
              <p className="text-xs text-gray-500">3.3 points</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg mb-2">B</div>
              <p className="text-sm text-gray-600">80-82%</p>
              <p className="text-xs text-gray-500">3.0 points</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
