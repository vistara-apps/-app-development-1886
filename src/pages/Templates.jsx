import React, { useState } from 'react'
import { Search, Filter, Eye, Edit3 } from 'lucide-react'

export function Templates() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Templates' },
    { id: 'saas', name: 'SaaS' },
    { id: 'ecommerce', name: 'E-commerce' },
    { id: 'portfolio', name: 'Portfolio' },
    { id: 'agency', name: 'Agency' },
    { id: 'startup', name: 'Startup' }
  ]

  const templates = [
    {
      id: 1,
      name: 'SaaS Hero Landing',
      category: 'saas',
      description: 'Perfect for software companies and SaaS products',
      image: '/api/placeholder/300/200',
      tags: ['hero', 'features', 'pricing'],
      isPremium: false
    },
    {
      id: 2,
      name: 'E-commerce Store',
      category: 'ecommerce',
      description: 'Showcase products with integrated shopping features',
      image: '/api/placeholder/300/200',
      tags: ['products', 'cart', 'testimonials'],
      isPremium: true
    },
    {
      id: 3,
      name: 'Creative Portfolio',
      category: 'portfolio',
      description: 'Showcase your work with stunning visual layouts',
      image: '/api/placeholder/300/200',
      tags: ['gallery', 'about', 'contact'],
      isPremium: false
    },
    {
      id: 4,
      name: 'Agency Landing',
      category: 'agency',
      description: 'Professional template for agencies and consultants',
      image: '/api/placeholder/300/200',
      tags: ['services', 'team', 'cta'],
      isPremium: true
    },
    {
      id: 5,
      name: 'Startup Launch',
      category: 'startup',
      description: 'Generate buzz for your startup launch',
      image: '/api/placeholder/300/200',
      tags: ['hero', 'waitlist', 'social'],
      isPremium: false
    },
    {
      id: 6,
      name: 'App Download',
      category: 'saas',
      description: 'Drive mobile app downloads and signups',
      image: '/api/placeholder/300/200',
      tags: ['app', 'download', 'features'],
      isPremium: true
    }
  ]

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-heading1 font-semibold text-text-primary">
          Templates
        </h1>
        <p className="text-text-secondary">
          Choose from our collection of professionally designed templates
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-default pl-10"
          />
        </div>

        {/* Category Filter */}
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="input-default pl-10 pr-4 appearance-none"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map(template => (
          <div key={template.id} className="card group hover:shadow-lg transition-all duration-200">
            {/* Template Preview */}
            <div className="relative overflow-hidden rounded-t-lg bg-gray-100 h-48">
              {template.isPremium && (
                <div className="absolute top-2 right-2 bg-accent text-white px-2 py-1 rounded text-xs font-medium z-10">
                  Premium
                </div>
              )}
              
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-text-secondary">Template Preview</div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                <button className="btn-secondary flex items-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>Preview</span>
                </button>
                <button className="btn-primary flex items-center space-x-1">
                  <Edit3 className="w-4 h-4" />
                  <span>Use Template</span>
                </button>
              </div>
            </div>

            {/* Template Info */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {template.name}
              </h3>
              <p className="text-text-secondary mb-4 text-sm">
                {template.description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {template.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            No templates found
          </h3>
          <p className="text-text-secondary">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  )
}