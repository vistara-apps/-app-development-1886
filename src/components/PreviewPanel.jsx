import React from 'react'
import { useStore } from '../store/useStore'

export function PreviewPanel() {
  const { currentProject } = useStore()

  if (!currentProject) {
    return (
      <div className="p-6 text-center">
        <p className="text-text-secondary">No project to preview</p>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-text-primary">Preview</h3>
      </div>
      
      <div className="flex-1 overflow-auto p-4">
        <div className="bg-white rounded border shadow-sm">
          <iframe
            className="w-full h-full min-h-96"
            srcDoc={generatePreviewHTML(currentProject.content)}
            sandbox="allow-scripts"
          />
        </div>
      </div>
    </div>
  )
}

function generatePreviewHTML(content) {
  if (!content) return '<div>No content</div>'

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${content.title}</title>
      <style>
        body { margin: 0; font-family: system-ui, -apple-system, sans-serif; }
        .hero { background: linear-gradient(135deg, #3b82f6, #10b981); color: white; padding: 80px 20px; text-center; }
        .features { padding: 80px 20px; }
        .feature-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; max-width: 1200px; margin: 0 auto; }
        .feature { text-align: center; }
        .testimonials { padding: 80px 20px; background: #f9fafb; }
        .cta { padding: 80px 20px; background: #3b82f6; color: white; text-center; }
        .btn { padding: 16px 32px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
      </style>
    </head>
    <body>
      ${content.sections.map(section => {
        switch (section.type) {
          case 'hero':
            return `
              <div class="hero">
                <h1 style="font-size: 3rem; margin-bottom: 1rem;">${section.content.headline}</h1>
                <p style="font-size: 1.25rem; margin-bottom: 2rem;">${section.content.subheadline}</p>
                <button class="btn" style="background: white; color: #3b82f6;">${section.content.cta}</button>
              </div>
            `
          case 'features':
            return `
              <div class="features">
                <h2 style="text-align: center; font-size: 2.5rem; margin-bottom: 3rem;">${section.content.title}</h2>
                <div class="feature-grid">
                  ${section.content.features.map(feature => `
                    <div class="feature">
                      <h3>${feature.title}</h3>
                      <p>${feature.description}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            `
          case 'cta':
            return `
              <div class="cta">
                <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">${section.content.headline}</h2>
                <p style="font-size: 1.25rem; margin-bottom: 2rem;">${section.content.description}</p>
                <button class="btn" style="background: white; color: #3b82f6;">${section.content.buttonText}</button>
              </div>
            `
          default:
            return ''
        }
      }).join('')}
    </body>
    </html>
  `
}