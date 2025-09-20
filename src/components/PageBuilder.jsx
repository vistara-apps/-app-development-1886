import React from 'react'
import { useStore } from '../store/useStore'
import { ElementBlock } from './ElementBlock'
import { Plus, Settings } from 'lucide-react'

export function PageBuilder({ viewMode }) {
  const { currentProject, selectedElement, setSelectedElement } = useStore()

  if (!currentProject?.content) {
    return (
      <div className="p-8 text-center">
        <p className="text-text-secondary">No content to display</p>
      </div>
    )
  }

  const { sections } = currentProject.content

  const getViewportClass = () => {
    switch (viewMode) {
      case 'mobile':
        return 'max-w-sm mx-auto'
      case 'tablet':
        return 'max-w-2xl mx-auto'
      default:
        return 'max-w-full'
    }
  }

  return (
    <div className="p-6">
      <div className={`${getViewportClass()} bg-white shadow-lg rounded-lg overflow-hidden`}>
        {sections.map((section, index) => (
          <ElementBlock
            key={index}
            section={section}
            index={index}
            isSelected={selectedElement === index}
            onSelect={() => setSelectedElement(index)}
          />
        ))}
        
        {/* Add Section Button */}
        <div className="p-8 border-t border-gray-200 bg-gray-50">
          <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors flex items-center justify-center space-x-2 text-text-secondary hover:text-primary">
            <Plus className="w-5 h-5" />
            <span>Add Section</span>
          </button>
        </div>
      </div>
    </div>
  )
}