import React, { useState } from 'react'
import { useStore } from '../store/useStore'
import { aiService } from '../services/aiService'
import { Sparkles, Loader } from 'lucide-react'

export function AIForm() {
  const [prompt, setPrompt] = useState('')
  const [projectType, setProjectType] = useState('landing-page')
  const { setIsGenerating, setCurrentProject, addToGenerationHistory } = useStore()
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!prompt.trim()) return

    setError('')
    setIsGenerating(true)

    try {
      const generatedContent = await aiService.generateLandingPage(prompt, projectType)
      
      const newProject = {
        id: Date.now().toString(),
        name: generatedContent.title || 'AI Generated Page',
        type: projectType,
        content: generatedContent,
        createdAt: new Date().toISOString(),
        status: 'draft'
      }

      setCurrentProject(newProject)
      addToGenerationHistory({
        prompt,
        projectType,
        result: generatedContent,
        timestamp: new Date().toISOString()
      })
    } catch (err) {
      setError(err.message || 'Failed to generate content')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="card p-8 max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-heading2 font-semibold text-text-primary mb-2">
          AI Landing Page Generator
        </h2>
        <p className="text-text-secondary">
          Describe your project and let AI create the perfect landing page structure for you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-label text-text-primary mb-2">
            Project Type
          </label>
          <select
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="input-default"
          >
            <option value="landing-page">Landing Page</option>
            <option value="sales-page">Sales Page</option>
            <option value="coming-soon">Coming Soon</option>
            <option value="lead-magnet">Lead Magnet</option>
            <option value="event-page">Event Page</option>
            <option value="portfolio">Portfolio</option>
          </select>
        </div>

        <div>
          <label className="block text-label text-text-primary mb-2">
            Describe Your Project
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A landing page for a new SaaS productivity tool that helps remote teams collaborate better. Target audience is small business owners and team managers."
            className="input-default h-32 resize-none"
            required
          />
          <p className="text-xs text-text-secondary mt-2">
            Be specific about your product, target audience, and goals for better results.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={!prompt.trim()}
          className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate Landing Page</span>
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-medium text-text-primary mb-3">
          Example Prompts:
        </h3>
        <div className="space-y-2">
          <button
            onClick={() => setPrompt("A landing page for a new AI-powered email marketing tool that helps e-commerce businesses increase sales through personalized campaigns")}
            className="text-sm text-primary hover:text-blue-600 block text-left"
          >
            → AI Email Marketing Tool
          </button>
          <button
            onClick={() => setPrompt("A portfolio website for a freelance graphic designer specializing in brand identity and logo design for startups")}
            className="text-sm text-primary hover:text-blue-600 block text-left"
          >
            → Freelance Designer Portfolio
          </button>
          <button
            onClick={() => setPrompt("A lead magnet page offering a free productivity guide for busy entrepreneurs and small business owners")}
            className="text-sm text-primary hover:text-blue-600 block text-left"
          >
            → Productivity Guide Lead Magnet
          </button>
        </div>
      </div>
    </div>
  )
}