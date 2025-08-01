'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  BanknotesIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon,
  EyeIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CreditCardIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

export default function AdminFinances() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const transactions = [
    {
      id: 1,
      studentName: 'Sarah Mwamba',
      studentId: 'LHI2025001',
      type: 'Tuition Fee',
      amount: 25000,
      status: 'Paid',
      date: '2025-01-15',
      dueDate: '2025-01-10',
      program: 'Bachelor of Nursing',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN001245'
    },
    {
      id: 2,
      studentName: 'John Banda',
      studentId: 'LHI2024002',
      type: 'Tuition Fee',
      amount: 30000,
      status: 'Pending',
      date: null,
      dueDate: '2025-02-15',
      program: 'Clinical Medicine',
      paymentMethod: null,
      reference: null
    },
    {
      id: 3,
      studentName: 'Mary Tembo',
      studentId: 'LHI2024003',
      type: 'Registration Fee',
      amount: 500,
      status: 'Paid',
      date: '2025-01-05',
      dueDate: '2025-01-05',
      program: 'Community Health',
      paymentMethod: 'Mobile Money',
      reference: 'TXN001189'
    },
    {
      id: 4,
      studentName: 'Peter Zulu',
      studentId: 'LHI2024004',
      type: 'Library Fee',
      amount: 200,
      status: 'Overdue',
      date: null,
      dueDate: '2023-12-30',
      program: 'Laboratory Sciences',
      paymentMethod: null,
      reference: null
    },
    {
      id: 5,
      studentName: 'Grace Phiri',
      studentId: 'LHI2024005',
      type: 'Examination Fee',
      amount: 1500,
      status: 'Paid',
      date: '2024-01-20',
      dueDate: '2024-01-18',
      program: 'Pharmacy Technology',
      paymentMethod: 'Cash',
      reference: 'TXN001278'
    },
    {
      id: 6,
      studentName: 'Michael Mulenga',
      studentId: 'LHI2024006',
      type: 'Tuition Fee',
      amount: 28000,
      status: 'Partial',
      date: '2024-01-25',
      dueDate: '2024-01-20',
      program: 'Physiotherapy',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN001301'
    }
  ];

  const types = ['all', 'Tuition Fee', 'Registration Fee', 'Library Fee', 'Examination Fee', 'Hostel Fee', 'Other'];
  const statuses = ['all', 'Paid', 'Pending', 'Overdue', 'Partial', 'Refunded'];

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (transaction.reference && transaction.reference.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'all' || transaction.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || transaction.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Financial Statistics
  const totalRevenue = transactions.filter(t => t.status === 'Paid').reduce((sum, t) => sum + t.amount, 0);
  const pendingAmount = transactions.filter(t => t.status === 'Pending').reduce((sum, t) => sum + t.amount, 0);
  const overdueAmount = transactions.filter(t => t.status === 'Overdue').reduce((sum, t) => sum + t.amount, 0);
  const partialAmount = transactions.filter(t => t.status === 'Partial').reduce((sum, t) => sum + t.amount * 0.6, 0); // Assuming 60% paid

  const stats = [
    { 
      label: 'Total Revenue', 
      value: `K${totalRevenue.toLocaleString()}`, 
      color: 'bg-green-500',
      change: '+12.5%',
      changeType: 'increase'
    },
    { 
      label: 'Pending Payments', 
      value: `K${pendingAmount.toLocaleString()}`, 
      color: 'bg-yellow-500',
      change: '+5.2%',
      changeType: 'increase'
    },
    { 
      label: 'Overdue Amount', 
      value: `K${overdueAmount.toLocaleString()}`, 
      color: 'bg-red-500',
      change: '-8.1%',
      changeType: 'decrease'
    },
    { 
      label: 'Collection Rate', 
      value: `${Math.round((totalRevenue / (totalRevenue + pendingAmount + overdueAmount)) * 100)}%`, 
      color: 'bg-blue-500',
      change: '+3.4%',
      changeType: 'increase'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Overdue':
        return 'bg-red-100 text-red-800';
      case 'Partial':
        return 'bg-blue-100 text-blue-800';
      case 'Refunded':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Paid':
        return <CheckCircleIcon className="h-4 w-4 text-green-600" />;
      case 'Pending':
        return <ClockIcon className="h-4 w-4 text-yellow-600" />;
      case 'Overdue':
        return <ExclamationTriangleIcon className="h-4 w-4 text-red-600" />;
      case 'Partial':
        return <CreditCardIcon className="h-4 w-4 text-blue-600" />;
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
              <BanknotesIcon className="h-8 w-8 text-green-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Financial Management</h1>
            </div>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition-colors">
              <PlusIcon className="h-5 w-5 mr-2" />
              Record Payment
            </button>
          </div>
          <p className="text-gray-600">Monitor payments, fees, and financial transactions across the institution.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <BanknotesIcon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center">
                {stat.changeType === 'increase' ? (
                  <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
                ) : (
                  <ArrowTrendingDownIcon className="h-4 w-4 text-red-500 mr-1" />
                )}
                <span className={`text-sm font-medium ${
                  stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-1">from last month</span>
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
                placeholder="Search by student name, ID, or reference..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Type Filter */}
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-5 w-5 text-gray-400" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {types.map(type => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type}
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
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </p>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Due Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-800 font-semibold text-sm">
                            {transaction.studentName.charAt(0)}
                          </span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{transaction.studentName}</div>
                          <div className="text-sm text-gray-500">{transaction.studentId}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{transaction.type}</div>
                      <div className="text-sm text-gray-500">{transaction.program}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">K{transaction.amount.toLocaleString()}</div>
                      {transaction.paymentMethod && (
                        <div className="text-sm text-gray-500">{transaction.paymentMethod}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getStatusIcon(transaction.status)}
                        <span className={`ml-2 px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(transaction.status)}`}>
                          {transaction.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {new Date(transaction.dueDate).toLocaleDateString()}
                      </div>
                      {transaction.date && (
                        <div className="text-sm text-gray-500">
                          Paid: {new Date(transaction.date).toLocaleDateString()}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-green-600 hover:text-green-900">
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        {transaction.status !== 'Paid' && (
                          <button className="text-blue-600 hover:text-blue-900">
                            <CreditCardIcon className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* No Results */}
        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <BanknotesIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
