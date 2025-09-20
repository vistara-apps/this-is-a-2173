import React from 'react'
import { useLocation } from 'react-router-dom'
import Navigation from './Navigation'
import Header from './Header'

export default function AppShell({ children }) {
  const location = useLocation()
  const isSessionPage = location.pathname === '/session'

  return (
    <div className="flex flex-col h-screen">
      {/* Header - hidden on session page for immersive experience */}
      {!isSessionPage && <Header />}
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation - hidden on mobile session page */}
        {!isSessionPage && (
          <div className="hidden md:block w-64 bg-surface border-r border-gray-200">
            <Navigation />
          </div>
        )}
        
        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
      
      {/* Bottom Navigation - mobile only, hidden on session page */}
      {!isSessionPage && (
        <div className="md:hidden bg-surface border-t border-gray-200">
          <Navigation mobile />
        </div>
      )}
    </div>
  )
}