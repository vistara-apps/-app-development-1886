import React, { useState } from 'react'
import { usePaymentContext } from '../hooks/usePaymentContext'
import { 
  User, 
  CreditCard, 
  Bell, 
  Shield, 
  Globe,
  Key,
  Zap,
  Check
} from 'lucide-react'

export function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  const [paid, setPaid] = useState(false)
  const { createSession } = usePaymentContext()

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'integrations', name: 'Integrations', icon: Globe }
  ]

  const handleUpgradeToPro = async () => {
    try {
      await createSession()
      setPaid(true)
    } catch (error) {
      console.error('Payment failed:', error)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-heading1 font-semibold text-text-primary">
          Settings
        </h1>
        <p className="text-text-secondary">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
                  }
                `}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && <ProfileSettings />}
          {activeTab === 'billing' && <BillingSettings paid={paid} onUpgrade={handleUpgradeToPro} />}
          {activeTab === 'notifications' && <NotificationSettings />}
          {activeTab === 'security' && <SecuritySettings />}
          {activeTab === 'integrations' && <IntegrationSettings />}
        </div>
      </div>
    </div>
  )
}

function ProfileSettings() {
  return (
    <div className="card p-6 space-y-6">
      <h2 className="text-heading2 font-semibold text-text-primary">
        Profile Information
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-label text-text-primary mb-2">
            First Name
          </label>
          <input
            type="text"
            defaultValue="John"
            className="input-default"
          />
        </div>
        
        <div>
          <label className="block text-label text-text-primary mb-2">
            Last Name
          </label>
          <input
            type="text"
            defaultValue="Doe"
            className="input-default"
          />
        </div>
        
        <div className="md:col-span-2">
          <label className="block text-label text-text-primary mb-2">
            Email
          </label>
          <input
            type="email"
            defaultValue="john@example.com"
            className="input-default"
          />
        </div>
        
        <div className="md:col-span-2">
          <label className="block text-label text-text-primary mb-2">
            Bio
          </label>
          <textarea
            className="input-default h-24 resize-none"
            placeholder="Tell us about yourself..."
          />
        </div>
      </div>
      
      <div className="flex justify-end">
        <button className="btn-primary">
          Save Changes
        </button>
      </div>
    </div>
  )
}

function BillingSettings({ paid, onUpgrade }) {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      features: ['3 AI generations', 'Basic templates', 'Standard analytics'],
      current: !paid
    },
    {
      name: 'Pro',
      price: '$29',
      features: ['Unlimited AI generations', 'Premium templates', 'Advanced analytics', 'A/B testing'],
      current: paid
    }
  ]

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h2 className="text-heading2 font-semibold text-text-primary mb-6">
          Subscription Plan
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map(plan => (
            <div
              key={plan.name}
              className={`border rounded-lg p-6 ${plan.current ? 'border-primary bg-primary/5' : 'border-gray-200'}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text-primary">
                  {plan.name}
                </h3>
                {plan.current && (
                  <span className="bg-primary text-white px-2 py-1 rounded text-xs font-medium">
                    Current
                  </span>
                )}
              </div>
              
              <div className="mb-4">
                <span className="text-2xl font-bold text-text-primary">
                  {plan.price}
                </span>
                {plan.price !== '$0' && (
                  <span className="text-text-secondary">/month</span>
                )}
              </div>
              
              <ul className="space-y-2 mb-6">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-accent" />
                    <span className="text-text-secondary text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              {!plan.current && (
                <button
                  onClick={onUpgrade}
                  className="btn-primary w-full"
                >
                  {plan.name === 'Pro' ? 'Upgrade to Pro' : 'Downgrade'}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {paid && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Payment Method
          </h3>
          <div className="flex items-center space-x-4 p-4 border rounded-lg">
            <CreditCard className="w-8 h-8 text-text-secondary" />
            <div>
              <div className="font-medium text-text-primary">•••• •••• •••• 4242</div>
              <div className="text-sm text-text-secondary">Expires 12/25</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function NotificationSettings() {
  const notifications = [
    { id: 'email_updates', label: 'Email updates', description: 'Receive email notifications about your projects' },
    { id: 'marketing', label: 'Marketing emails', description: 'Receive emails about new features and tips' },
    { id: 'analytics', label: 'Analytics reports', description: 'Weekly performance reports' },
    { id: 'security', label: 'Security alerts', description: 'Important security notifications' }
  ]

  return (
    <div className="card p-6">
      <h2 className="text-heading2 font-semibold text-text-primary mb-6">
        Notification Preferences
      </h2>
      
      <div className="space-y-6">
        {notifications.map(notification => (
          <div key={notification.id} className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text-primary">
                {notification.label}
              </div>
              <div className="text-sm text-text-secondary">
                {notification.description}
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}

function SecuritySettings() {
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h2 className="text-heading2 font-semibold text-text-primary mb-6">
          Password
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-label text-text-primary mb-2">
              Current Password
            </label>
            <input
              type="password"
              className="input-default"
            />
          </div>
          
          <div>
            <label className="block text-label text-text-primary mb-2">
              New Password
            </label>
            <input
              type="password"
              className="input-default"
            />
          </div>
          
          <div>
            <label className="block text-label text-text-primary mb-2">
              Confirm New Password
            </label>
            <input
              type="password"
              className="input-default"
            />
          </div>
          
          <button className="btn-primary">
            Update Password
          </button>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          API Keys
        </h3>
        <p className="text-text-secondary mb-4">
          Manage your API keys for external integrations
        </p>
        
        <div className="flex items-center space-x-4 p-4 border rounded-lg">
          <Key className="w-6 h-6 text-text-secondary" />
          <div className="flex-1">
            <div className="font-medium text-text-primary">Production API Key</div>
            <div className="text-sm text-text-secondary font-mono">
              aura_••••••••••••••••••••••••••••••••
            </div>
          </div>
          <button className="btn-secondary">
            Regenerate
          </button>
        </div>
      </div>
    </div>
  )
}

function IntegrationSettings() {
  const integrations = [
    {
      name: 'Google Analytics',
      description: 'Track page views and user behavior',
      icon: '📊',
      connected: false
    },
    {
      name: 'Stripe',
      description: 'Accept payments and manage subscriptions',
      icon: '💳',
      connected: true
    },
    {
      name: 'Mailchimp',
      description: 'Sync email subscribers',
      icon: '📧',
      connected: false
    },
    {
      name: 'Zapier',
      description: 'Automate workflows',
      icon: '⚡',
      connected: false
    }
  ]

  return (
    <div className="card p-6">
      <h2 className="text-heading2 font-semibold text-text-primary mb-6">
        Integrations
      </h2>
      
      <div className="space-y-4">
        {integrations.map(integration => (
          <div key={integration.name} className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="text-2xl">{integration.icon}</div>
              <div>
                <div className="font-medium text-text-primary">
                  {integration.name}
                </div>
                <div className="text-sm text-text-secondary">
                  {integration.description}
                </div>
              </div>
            </div>
            
            <button
              className={integration.connected ? 'btn-secondary' : 'btn-primary'}
            >
              {integration.connected ? 'Disconnect' : 'Connect'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}