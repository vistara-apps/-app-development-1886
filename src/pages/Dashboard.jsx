import React from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { 
  Plus, 
  BarChart3, 
  Eye, 
  Edit3, 
  Copy,
  Trash2,
  TrendingUp,
  Users,
  MousePointer
} from 'lucide-react'

export function Dashboard() {
  const { projects } = useStore()

  // Mock data for stats
  const stats = [
    {
      title: 'Total Views',
      value: '12,543',
      change: '+12%',
      icon: Eye,
      trend: 'up'
    },
    {
      title: 'Conversions',
      value: '1,432',
      change: '+8%',
      icon: TrendingUp,
      trend: 'up'
    },
    {
      title: 'Click Rate',
      value: '3.2%',
      change: '+0.5%',
      icon: MousePointer,
      trend: 'up'
    },
    {
      title: 'Active Projects',
      value: projects.length.toString(),
      change: '+2',
      icon: Users,
      trend: 'up'
    }
  ]

  // Mock projects data
  const mockProjects = [
    {
      id: 1,
      name: 'SaaS Landing Page',
      type: 'Landing Page',
      status: 'Published',
      views: 2847,
      conversions: 123,
      lastModified: '2 hours ago',
      url: 'https://my-saas.auraflow.app'
    },
    {
      id: 2,
      name: 'Product Launch',
      type: 'Landing Page',
      status: 'Draft',
      views: 0,
      conversions: 0,
      lastModified: '1 day ago',
      url: null
    },
    {
      id: 3,
      name: 'Email Signup',
      type: 'Micro App',
      status: 'Published',
      views: 1543,
      conversions: 89,
      lastModified: '3 days ago',
      url: 'https://signup.auraflow.app'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-heading1 font-semibold text-text-primary">
            Dashboard
          </h1>
          <p className="text-text-secondary">
            Overview of your projects and performance
          </p>
        </div>
        
        <Link to="/editor" className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </Link>
      </div>

      {/* Stats Grid */}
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

      {/* Projects Table */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-heading2 font-semibold text-text-primary">
              Recent Projects
            </h2>
            <Link to="/templates" className="text-primary hover:text-blue-600 font-medium">
              View all
            </Link>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Project
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Last Modified
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockProjects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-text-primary">
                        {project.name}
                      </div>
                      {project.url && (
                        <div className="text-xs text-text-secondary">
                          {project.url}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-text-secondary">
                      {project.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      project.status === 'Published' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-text-primary">
                      {project.views.toLocaleString()} views
                    </div>
                    <div className="text-xs text-text-secondary">
                      {project.conversions} conversions
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                    {project.lastModified}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Link 
                        to={`/editor/${project.id}`}
                        className="text-primary hover:text-blue-600"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Link>
                      <button className="text-text-secondary hover:text-text-primary">
                        <Copy className="w-4 h-4" />
                      </button>
                      <button className="text-red-500 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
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