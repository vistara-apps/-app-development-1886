import React from 'react'
import { Link } from 'react-router-dom'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { 
  Sparkles, 
  Zap, 
  BarChart3, 
  Palette, 
  TestTube,
  ArrowRight,
  Check
} from 'lucide-react'

export function Landing() {
  const features = [
    {
      icon: Sparkles,
      title: 'AI Landing Page Generator',
      description: 'Generate professional landing pages from simple prompts in seconds'
    },
    {
      icon: Palette,
      title: 'Drag & Drop Editor',
      description: 'Customize your pages with an intuitive visual editor'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Track performance with actionable insights and metrics'
    },
    {
      icon: TestTube,
      title: 'A/B Testing',
      description: 'Optimize conversions with built-in split testing'
    }
  ]

  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started',
      features: [
        '3 AI-generated pages',
        'Basic templates',
        'Standard analytics',
        'Community support'
      ]
    },
    {
      name: 'Pro',
      price: '$29',
      description: 'For creators and entrepreneurs',
      features: [
        'Unlimited AI generations',
        'Premium templates',
        'Advanced analytics',
        'A/B testing',
        'Custom domains',
        'Priority support'
      ],
      popular: true
    },
    {
      name: 'Business',
      price: '$79',
      description: 'For growing businesses',
      features: [
        'Everything in Pro',
        'White-label options',
        'Advanced integrations',
        'Custom branding',
        'Dedicated support',
        'Team collaboration'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg to-gray-50">
      {/* Header */}
      <header className="container mx-auto py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-text-primary">AuraFlow Builder</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <ConnectButton />
            <Link to="/dashboard" className="btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-display font-bold text-text-primary mb-6">
            AI-Powered Landing Pages & 
            <span className="text-primary"> Micro-Apps </span>
            in Minutes
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Build, deploy, and optimize high-converting landing pages with AI assistance. 
            No coding required, just describe what you need.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard" className="btn-primary text-lg px-8 py-3">
              Start Building Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <button className="btn-secondary text-lg px-8 py-3">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto py-20">
        <div className="text-center mb-16">
          <h2 className="text-heading1 font-semibold text-text-primary mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            From AI-powered generation to advanced analytics, we've got all the tools 
            to help you create and optimize your online presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card p-6 text-center hover:shadow-md transition-all duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {feature.title}
              </h3>
              <p className="text-text-secondary">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container mx-auto py-20">
        <div className="text-center mb-16">
          <h2 className="text-heading1 font-semibold text-text-primary mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Choose the plan that works best for you. Upgrade or downgrade at any time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`card p-8 relative ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {plan.name}
                </h3>
                <div className="mb-2">
                  <span className="text-3xl font-bold text-text-primary">
                    {plan.price}
                  </span>
                  {plan.price !== '$0' && (
                    <span className="text-text-secondary">/month</span>
                  )}
                </div>
                <p className="text-text-secondary">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-accent" />
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={plan.popular ? 'btn-primary w-full' : 'btn-secondary w-full'}>
                {plan.name === 'Free' ? 'Start Free' : 'Choose Plan'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto py-20 text-center">
        <div className="card p-12 bg-gradient-to-r from-primary to-accent text-white max-w-4xl mx-auto">
          <h2 className="text-heading1 font-semibold mb-4">
            Ready to build your next landing page?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of creators who are already using AuraFlow to grow their business.
          </p>
          <Link to="/dashboard" className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-medium inline-flex items-center">
            Get Started for Free
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-gradient-to-br from-primary to-accent rounded flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-text-primary">AuraFlow Builder</span>
          </div>
          <p className="text-text-secondary">
            © 2024 AuraFlow Builder. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}