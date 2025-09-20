import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Edit3, 
  BarChart3, 
  Grid3X3, 
  Settings,
  Plus
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Editor', href: '/editor', icon: Edit3 },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Templates', href: '/templates', icon: Grid3X3 },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function Sidebar() {
  const location = useLocation()
  
  return (
    <aside className="w-64 bg-surface border-r border-gray-200 min-h-screen p-4">
      <div className="space-y-1">
        <Link 
          to="/editor"
          className="w-full btn-primary flex items-center justify-center space-x-2 mb-6"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </Link>
        
        {navigation.map((item) => {
          const isActive = location.pathname === item.href
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`
                flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                ${isActive 
                  ? 'bg-primary text-white' 
                  : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
                }
              `}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </div>
    </aside>
  )
}