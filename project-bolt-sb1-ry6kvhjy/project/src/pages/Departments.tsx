import React from 'react';
import { Building2, Users, TrendingUp, Clock } from 'lucide-react';

const Departments: React.FC = () => {
  const departments = [
    {
      name: 'Public Works',
      head: 'John Smith',
      staff: 24,
      activeIssues: 45,
      resolvedThisMonth: 189,
      avgResponseTime: '2.3 days',
      workload: 89
    },
    {
      name: 'Transportation',
      head: 'Sarah Johnson',
      staff: 18,
      activeIssues: 31,
      resolvedThisMonth: 156,
      avgResponseTime: '1.8 days',
      workload: 76
    },
    {
      name: 'Parks & Recreation',
      head: 'Mike Wilson',
      staff: 15,
      activeIssues: 22,
      resolvedThisMonth: 134,
      avgResponseTime: '3.1 days',
      workload: 65
    },
    {
      name: 'Utilities',
      head: 'Emma Davis',
      staff: 12,
      activeIssues: 24,
      resolvedThisMonth: 118,
      avgResponseTime: '1.5 days',
      workload: 58
    },
    {
      name: 'Environmental Services',
      head: 'Robert Brown',
      staff: 10,
      activeIssues: 11,
      resolvedThisMonth: 87,
      avgResponseTime: '4.2 days',
      workload: 45
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Departments</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Add Department
        </button>
      </div>

      {/* Department Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {departments.map((dept) => (
          <div key={dept.name} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Building2 className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-semibold text-gray-900">{dept.name}</h3>
                  <p className="text-sm text-gray-600">Head: {dept.head}</p>
                </div>
              </div>
            </div>

            {/* Workload Indicator */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700">Current Workload</span>
                <span className="text-sm text-gray-500">{dept.workload}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    dept.workload > 80 ? 'bg-red-500' : 
                    dept.workload > 60 ? 'bg-orange-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${dept.workload}%` }}
                ></div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Users className="w-4 h-4 text-gray-400 mr-1" />
                </div>
                <p className="text-xl font-bold text-gray-900">{dept.staff}</p>
                <p className="text-xs text-gray-600">Staff Members</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Clock className="w-4 h-4 text-gray-400 mr-1" />
                </div>
                <p className="text-xl font-bold text-gray-900">{dept.activeIssues}</p>
                <p className="text-xs text-gray-600">Active Issues</p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Resolved This Month:</span>
                <span className="font-medium text-green-600">{dept.resolvedThisMonth}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Avg Response Time:</span>
                <span className="font-medium text-gray-900">{dept.avgResponseTime}</span>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Department Performance Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Performance Overview</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Staff</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Active Issues</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Resolved (Month)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Response Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Workload</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {departments.map((dept) => (
                <tr key={dept.name} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <Building2 className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{dept.name}</div>
                        <div className="text-sm text-gray-500">{dept.head}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {dept.staff}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                      {dept.activeIssues}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {dept.resolvedThisMonth}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {dept.avgResponseTime}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className={`h-2 rounded-full ${
                            dept.workload > 80 ? 'bg-red-500' : 
                            dept.workload > 60 ? 'bg-orange-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${dept.workload}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-900">{dept.workload}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Departments;