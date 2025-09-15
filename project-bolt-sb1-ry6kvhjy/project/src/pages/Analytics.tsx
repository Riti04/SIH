import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  Calendar,
  FileText,
  PieChart
} from 'lucide-react';

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30d');

  const departmentData = [
    { name: 'Public Works', reports: 234, resolved: 189, pending: 45 },
    { name: 'Transportation', reports: 187, resolved: 156, pending: 31 },
    { name: 'Parks & Recreation', reports: 156, resolved: 134, pending: 22 },
    { name: 'Utilities', reports: 142, resolved: 118, pending: 24 },
    { name: 'Environmental', reports: 98, resolved: 87, pending: 11 }
  ];

  const trendData = [
    { month: 'Jan', reports: 120 },
    { month: 'Feb', reports: 135 },
    { month: 'Mar', reports: 148 },
    { month: 'Apr', reports: 162 },
    { month: 'May', reports: 155 },
    { month: 'Jun', reports: 178 },
    { month: 'Jul', reports: 192 },
    { month: 'Aug', reports: 186 },
    { month: 'Sep', reports: 201 },
    { month: 'Oct', reports: 218 },
    { month: 'Nov', reports: 205 },
    { month: 'Dec', reports: 234 }
  ];

  const maxReports = Math.max(...departmentData.map(d => d.reports));
  const maxTrend = Math.max(...trendData.map(d => d.reports));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Reports</p>
              <p className="text-2xl font-bold text-gray-900">1,247</p>
              <p className="text-sm text-green-600 mt-1">↑ 12% from last period</p>
            </div>
            <div className="bg-blue-500 p-3 rounded-lg">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Resolution Rate</p>
              <p className="text-2xl font-bold text-gray-900">78.5%</p>
              <p className="text-sm text-green-600 mt-1">↑ 5.2% from last period</p>
            </div>
            <div className="bg-green-500 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Resolution Time</p>
              <p className="text-2xl font-bold text-gray-900">4.2 days</p>
              <p className="text-sm text-red-600 mt-1">↑ 0.3 days from last period</p>
            </div>
            <div className="bg-orange-500 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Bar Chart: Reports Per Department */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Reports Per Department</h2>
            <BarChart3 className="w-5 h-5 text-gray-500" />
          </div>
          <div className="space-y-4">
            {departmentData.map((dept, index) => (
              <div key={dept.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{dept.name}</span>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{dept.reports} total</span>
                    <span className="text-green-600">{dept.resolved} resolved</span>
                    <span className="text-orange-600">{dept.pending} pending</span>
                  </div>
                </div>
                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${(dept.reports / maxReports) * 100}%` }}
                    ></div>
                  </div>
                  <div 
                    className="absolute top-0 bg-green-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${(dept.resolved / maxReports) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Line Chart: Report Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Report Trends Over Time</h2>
            <TrendingUp className="w-5 h-5 text-gray-500" />
          </div>
          <div className="h-64">
            {/* Simulated line chart */}
            <div className="h-full flex items-end justify-between space-x-1">
              {trendData.map((data, index) => (
                <div key={data.month} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t transition-all duration-500 hover:from-blue-600 hover:to-blue-400"
                    style={{ 
                      height: `${(data.reports / maxTrend) * 100}%`,
                      minHeight: '20px'
                    }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">{data.month}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
            <span>0</span>
            <span>{maxTrend} reports</span>
          </div>
        </div>
      </div>

      {/* Additional Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Issue Types Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Issue Types</h2>
            <PieChart className="w-5 h-5 text-gray-500" />
          </div>
          <div className="space-y-3">
            {[
              { type: 'Potholes', count: 342, color: 'bg-red-500' },
              { type: 'Street Lights', count: 287, color: 'bg-blue-500' },
              { type: 'Graffiti', count: 201, color: 'bg-green-500' },
              { type: 'Water Leaks', count: 156, color: 'bg-orange-500' },
              { type: 'Other', count: 261, color: 'bg-gray-500' }
            ].map((item) => (
              <div key={item.type} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full ${item.color} mr-3`}></div>
                  <span className="text-sm text-gray-700">{item.type}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Response Times */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Response Times</h2>
            <Calendar className="w-5 h-5 text-gray-500" />
          </div>
          <div className="space-y-4">
            {[
              { priority: 'High Priority', time: '2.1 hours', color: 'text-red-600' },
              { priority: 'Medium Priority', time: '1.3 days', color: 'text-orange-600' },
              { priority: 'Low Priority', time: '4.8 days', color: 'text-green-600' }
            ].map((item) => (
              <div key={item.priority} className="flex justify-between items-center">
                <span className="text-sm text-gray-700">{item.priority}</span>
                <span className={`text-sm font-medium ${item.color}`}>{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Export Options */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Export Reports</h2>
            <Download className="w-5 h-5 text-gray-500" />
          </div>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <FileText className="w-4 h-4 mr-2" />
              Export to CSV
            </button>
            <button className="w-full flex items-center justify-center px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              <FileText className="w-4 h-4 mr-2" />
              Export to PDF
            </button>
            <button className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Download Full Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;