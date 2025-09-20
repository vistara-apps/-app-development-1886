import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { AIForm } from '../components/AIForm'
import { PageBuilder } from '../components/PageBuilder'
import { PreviewPanel } from '../components/PreviewPanel'
import { 
  Save, 
  Eye, 
  Share, 
  Smartphone, 
  Monitor, 
  Settings
} from 'lucide-react'

export function Editor() {
  const { projectId } = useParams()
  const { currentProject, setCurrentProject, isGenerating } = useStore()
  const [viewMode, setViewMode] = useState('desktop') // desktop, tablet, mobile
  const [showPreview, setShowPreview] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    if (projectId && projectId !== 'new') {
      // Load existing project
      // This would typically fetch from an API
      setCurrentProject({
        id: projectId,
        name: 'My Project',
        content: null
      })
    } else {
      // New project
      setCurrentProject(null)
    }
  }, [projectId, setCurrentProject])

  const handleSave = () => {
    // Save project logic
    console.log('Saving project...', currentProject)
  }

  const handlePublish = () => {
    // Publish project logic
    console.log('Publishing project...', currentProject)
  }

  if (!currentProject && !isGenerating) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-heading1 font-semibold text-text-primary mb-4">
            Create Your Landing Page
          </h1>
          <p className="text-text-secondary mb-8">
            Describe your project and let AI generate a professional landing page for you.
          </p>
          <AIForm />
        </div>
      </div>
    )
  }

  if (isGenerating) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <h2 className="text-heading2 font-semibold text-text-primary mb-2">
            Generating Your Page...
          </h2>
          <p className="text-text-secondary">
            Our AI is crafting the perfect landing page for you.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Editor Header */}
      <div className="border-b border-gray-200 bg-surface p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-lg font-semibold text-text-primary">
              {currentProject?.name || 'Untitled Project'}
            </h1>
            
            {/* View Mode Toggle */}
            <div className="flex items-center border rounded-lg p-1">
              <button
                onClick={() => setViewMode('mobile')}
                className={`p-2 rounded ${viewMode === 'mobile' ? 'bg-primary text-white' : 'text-text-secondary'}`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('desktop')}
                className={`p-2 rounded ${viewMode === 'desktop' ? 'bg-primary text-white' : 'text-text-secondary'}`}
              >
                <Monitor className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="btn-secondary flex items-center space-x-2"
            >
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </button>
            
            <button
              onClick={handleSave}
              className="btn-secondary flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save</span>
            </button>
            
            <button
              onClick={handlePublish}
              className="btn-primary flex items-center space-x-2"
            >
              <Share className="w-4 h-4" />
              <span>Publish</span>
            </button>
            
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <Settings className="w-5 h-5 text-text-secondary" />
            </button>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Page Builder */}
        <div className="flex-1 overflow-auto">
          <PageBuilder viewMode={viewMode} />
        </div>

        {/* Right Panel - Preview or Settings */}
        {showPreview && (
          <div className="w-1/3 border-l border-gray-200 bg-gray-50">
            <PreviewPanel />
          </div>
        )}
      </div>
    </div>
  )
}