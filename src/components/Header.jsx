import React from 'react'
import { User, Bell, Settings } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Header() {
  const { state } = useApp()

  return (
    <header className="bg-surface border-b border-gray-200 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-text-primary">FocusFlow</h1>
          <div className="hidden sm:block">
            <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
              {state.user.subscriptionTier === 'free' ? 'Free' : 'Premium'}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-text-secondary" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-text-secondary" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <User className="w-5 h-5 text-text-secondary" />
          </button>
        </div>
      </div>
    </header>
  )
}