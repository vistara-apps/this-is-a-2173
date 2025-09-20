import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Play, BarChart3, Users, Settings } from 'lucide-react'
import { useApp } from '../context/AppContext'

const navigationItems = [
  { path: '/', icon: Home, label: 'Dashboard' },
  { path: '/session', icon: Play, label: 'Focus' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/teams', icon: Users, label: 'Teams' },
  { path: '/settings', icon: Settings, label: 'Settings' },
]

export default function Navigation({ mobile = false }) {
  const { state } = useApp()

  if (mobile) {
    return (
      <nav className="flex justify-around py-2">
        {navigationItems.slice(0, 4).map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                isActive
                  ? 'text-primary bg-primary/10'
                  : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-xs mt-1">{label}</span>
          </NavLink>
        ))}
      </nav>
    )
  }

  return (
    <nav className="p-4 space-y-2">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-text-primary mb-2">FocusFlow</h2>
        <div className="text-sm text-text-secondary">
          Welcome back, {state.user.email.split('@')[0]}
        </div>
      </div>
      
      {navigationItems.map(({ path, icon: Icon, label }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
              isActive
                ? 'text-primary bg-primary/10'
                : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
            }`
          }
        >
          <Icon className="w-5 h-5" />
          <span>{label}</span>
        </NavLink>
      ))}
      
      {/* Session indicator */}
      {state.currentSession && (
        <div className="mt-6 p-3 bg-accent/10 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-accent">Session Active</span>
          </div>
          <div className="text-xs text-text-secondary mt-1">
            {state.currentSession.focusMode}
          </div>
        </div>
      )}
    </nav>
  )
}