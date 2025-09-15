import React from 'react';
import { 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  MapPin,
  Building2
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const metrics = [
    {
      title: 'Total Reports',
      value: '1,247',
      change: '+12%',
      changeType: 'increase',
      icon: AlertCircle,
      color: 'bg-blue-500'
    },
    {
      title: 'Resolved',
      value: '892',
      change: '+8%',
      changeType: 'increase',
      icon: CheckCircle,
      color: 'bg-green-500'
    },
    {
      title: 'Pending',
      value: '355',
      change: '-5%',
      changeType: 'decrease',
      icon: Clock,
      color: 'bg-orange-500'
    },
    {
      title: 'Trends',
      value: '↑ 15%',
      change: 'This month',
      changeType: 'neutral',
      icon: TrendingUp,
      color: 'bg-purple-500'
    }
  ];

  const topDepartments = [
    { name: 'Public Works', workload: 89, reports: 234 },
    { name: 'Transportation', workload: 76, reports: 187 },
    { name: 'Parks & Recreation', workload: 65, reports: 156 },
    { name: 'Utilities', workload: 58, reports: 142 },
    { name: 'Environmental', workload: 45, reports: 98 }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="text-sm text-gray-500">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.title} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                  <p className={`text-sm mt-1 ${
                    metric.changeType === 'increase' ? 'text-green-600' : 
                    metric.changeType === 'decrease' ? 'text-red-600' : 'text-gray-500'
                  }`}>
                    {metric.change}
                  </p>
                </div>
                <div className={`${metric.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map View (Heatmap) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Map View (Heatmap)</h2>
            <MapPin className="w-5 h-5 text-gray-500" />
          </div>
          <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center relative overflow-hidden">
            {/* Simulated map with hotspots */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100"></div>
            <div className="absolute top-1/4 left-1/3 w-8 h-8 bg-red-500 rounded-full opacity-70 animate-pulse"></div>
            <div className="absolute top-1/2 right-1/4 w-6 h-6 bg-orange-500 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-yellow-500 rounded-full opacity-50 animate-pulse"></div>
            <p className="text-gray-600 z-10 bg-white px-3 py-2 rounded-lg shadow">
              Interactive heatmap showing report density across the city
            </p>
          </div>
          <div className="mt-4 flex items-center space-x-4 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span className="text-gray-600">High Priority</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
              <span className="text-gray-600">Medium Priority</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
              <span className="text-gray-600">Low Priority</span>
            </div>
          </div>
        </div>

        {/* Top Departments by Workload */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Top Departments by Workload</h2>
            <Building2 className="w-5 h-5 text-gray-500" />
          </div>
          <div className="space-y-4">
            {topDepartments.map((dept, index) => (
              <div key={dept.name} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">{dept.name}</span>
                    <span className="text-sm text-gray-500">{dept.reports} reports</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        index === 0 ? 'bg-red-500' : 
                        index === 1 ? 'bg-orange-500' : 
                        index === 2 ? 'bg-yellow-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${dept.workload}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{dept.workload}% capacity</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;