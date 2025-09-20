import React from 'react'
import { Settings, Eye, Copy, Trash2 } from 'lucide-react'

export function ElementBlock({ section, index, isSelected, onSelect }) {
  const renderSection = () => {
    switch (section.type) {
      case 'hero':
        return <HeroSection content={section.content} />
      case 'features':
        return <FeaturesSection content={section.content} />
      case 'testimonials':
        return <TestimonialsSection content={section.content} />
      case 'cta':
        return <CTASection content={section.content} />
      default:
        return <div className="p-8">Unknown section type: {section.type}</div>
    }
  }

  return (
    <div
      className={`relative group cursor-pointer ${isSelected ? 'ring-2 ring-primary' : ''}`}
      onClick={onSelect}
    >
      {/* Section Controls */}
      {isSelected && (
        <div className="absolute top-2 right-2 z-10 flex space-x-1">
          <button className="p-1 bg-white shadow-md rounded border text-text-secondary hover:text-primary">
            <Settings className="w-4 h-4" />
          </button>
          <button className="p-1 bg-white shadow-md rounded border text-text-secondary hover:text-primary">
            <Copy className="w-4 h-4" />
          </button>
          <button className="p-1 bg-white shadow-md rounded border text-text-secondary hover:text-red-600">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Section Content */}
      {renderSection()}

      {/* Hover Overlay */}
      {!isSelected && (
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="bg-white px-3 py-1 rounded shadow text-sm font-medium text-text-primary">
            Click to edit {section.type}
          </div>
        </div>
      )}
    </div>
  )
}

function HeroSection({ content }) {
  const { headline, subheadline, cta, backgroundType } = content

  return (
    <section className={`relative py-20 px-8 text-center ${
      backgroundType === 'gradient' 
        ? 'bg-gradient-to-br from-primary to-accent text-white' 
        : 'bg-gray-900 text-white'
    }`}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          {headline}
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          {subheadline}
        </p>
        <button className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
          {cta}
        </button>
      </div>
    </section>
  )
}

function FeaturesSection({ content }) {
  const { title, features } = content

  return (
    <section className="py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-text-primary">
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-primary rounded"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-text-primary">
                {feature.title}
              </h3>
              <p className="text-text-secondary">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection({ content }) {
  const { title, testimonials } = content

  return (
    <section className="py-20 px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-text-primary">
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
              <p className="text-text-primary mb-4 italic">
                "{testimonial.quote}"
              </p>
              <div>
                <div className="font-semibold text-text-primary">
                  {testimonial.author}
                </div>
                <div className="text-sm text-text-secondary">
                  {testimonial.role} at {testimonial.company}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection({ content }) {
  const { headline, description, buttonText } = content

  return (
    <section className="py-20 px-8 bg-primary text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          {headline}
        </h2>
        <p className="text-xl mb-8 opacity-90">
          {description}
        </p>
        <button className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
          {buttonText}
        </button>
      </div>
    </section>
  )
}