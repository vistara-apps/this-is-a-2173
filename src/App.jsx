import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import FocusSession from './pages/FocusSession'
import Analytics from './pages/Analytics'
import Teams from './pages/Teams'
import Settings from './pages/Settings'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/session" element={<FocusSession />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </AppShell>
      </div>
    </AppProvider>
  )
}

export default App