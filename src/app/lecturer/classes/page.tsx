'use client';

import Sidebar from '@/components/Sidebar';

export default function MyClasses() {
  const classes = [
    {
      id: 1,
      name: 'Human Anatomy',
      code: 'NURS 101',
      students: 45,
    },
    {
      id: 2,
      name: 'Pharmacology',
      code: 'NURS 201',
      students: 38,
    },
    // Add more classes as needed
  ];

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
          <h1 className="text-3xl font-bold text-gray-900">My Classes</h1>
          <p className="text-gray-600">Manage your classes effectively.</p>
        </div>

        {/* Classes List */}
        <div className="space-y-6">
          {classes.map((cls) => (
      	      <div key={cls.id} className="bg-white p-6 rounded-lg shadow-md transition-transform transform hover:scale-105">
                <h3 className="text-lg font-semibold text-gray-900">{cls.name} <span className="text-sm text-blue-500">(details)</span></h3>
                <p className="text-gray-600">Code: {cls.code}</p>
                <p className="text-gray-600">Students: {cls.students}</p>
                <button className="mt-4 py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600 transition">View Details</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

