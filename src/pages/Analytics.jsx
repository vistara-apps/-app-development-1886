import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { TrendingUp, Eye, MousePointer, Users, Calendar } from 'lucide-react'

export function Analytics() {
  // Mock analytics data
  const viewsData = [
    { date: '2024-01-01', views: 1200, conversions: 45 },
    { date: '2024-01-02', views: 1350, conversions: 52 },
    { date: '2024-01-03', views: 1100, conversions: 38 },
    { date: '2024-01-04', views: 1450, conversions: 61 },
    { date: '2024-01-05', views: 1600, conversions: 73 },
    { date: '2024-01-06', views: 1380, conversions: 55 },
    { date: '2024-01-07', views: 1520, conversions: 68 }
  ]

  const trafficSources = [
    { name: 'Direct', value: 45, color: '#3b82f6' },
    { name: 'Social Media', value: 25, color: '#10b981' },
    { name: 'Search', value: 20, color: '#f59e0b' },
    { name: 'Referral', value: 10, color: '#ef4444' }
  ]

  const topPages = [
    { name: 'SaaS Landing Page', views: 2847, conversions: 123, rate: '4.3%' },
    { name: 'Email Signup', views: 1543, conversions: 89, rate: '5.8%' },
    { name: 'Product Launch', views: 1234, conversions: 67, rate: '5.4%' },
    { name: 'Portfolio Home', views: 987, conversions: 34, rate: '3.4%' }
  ]

  const stats = [
    { title: 'Total Views', value: '48,329', change: '+12.5%', icon: Eye, trend: 'up' },
    { title: 'Unique Visitors', value: '32,145', change: '+8.2%', icon: Users, trend: 'up' },
    { title: 'Conversion Rate', value: '4.7%', change: '+0.3%', icon: TrendingUp, trend: 'up' },
    { title: 'Avg. Session', value: '2m 34s', change: '+15s', icon: Calendar, trend: 'up' }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-heading1 font-semibold text-text-primary">
          Analytics Dashboard
        </h1>
        <p className="text-text-secondary">
          Track your landing page performance and optimize for better conversions
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary font-medium">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-text-primary mt-1">
                  {stat.value}
                </p>
                <p className="text-sm text-accent mt-1">
                  {stat.change} from last month
                </p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Views & Conversions Chart */}
        <div className="card p-6">
          <h3 className="text-heading2 font-semibold text-text-primary mb-4">
            Views & Conversions
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={viewsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="views" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="conversions" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic Sources */}
        <div className="card p-6">
          <h3 className="text-heading2 font-semibold text-text-primary mb-4">
            Traffic Sources
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={trafficSources}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {trafficSources.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Pages Table */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-heading2 font-semibold text-text-primary">
            Top Performing Pages
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Page
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Views
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Conversions
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Conversion Rate
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {topPages.map((page, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-text-primary">
                      {page.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                    {page.views.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                    {page.conversions}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-accent">
                      {page.rate}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}