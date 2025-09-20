import React from 'react'
import { Link } from 'react-router-dom'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Sparkles, User } from 'lucide-react'

export function Header() {
  return (
    <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
      <div className="container flex items-center justify-between h-16">
        <Link to="/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-text-primary">AuraFlow</span>
        </Link>
        
        <div className="flex items-center space-x-4">
          <ConnectButton />
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <User className="w-5 h-5 text-text-secondary" />
          </button>
        </div>
      </div>
    </header>
  )
}