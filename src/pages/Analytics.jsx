import React from 'react'
import { TrendingUp, Clock, Target, Calendar } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Analytics() {
  const { state } = useApp()

  // Mock weekly data for demonstration
  const weeklyData = [
    { day: 'Mon', minutes: 45, sessions: 2 },
    { day: 'Tue', minutes: 60, sessions: 3 },
    { day: 'Wed', minutes: 30, sessions: 1 },
    { day: 'Thu', minutes: 90, sessions: 4 },
    { day: 'Fri', minutes: 75, sessions: 3 },
    { day: 'Sat', minutes: 40, sessions: 2 },
    { day: 'Sun', minutes: 55, sessions: 2 },
  ]

  const maxMinutes = Math.max(...weeklyData.map(d => d.minutes))

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">Analytics</h1>
        <p className="text-text-secondary">Track your focus journey and productivity insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-text-secondary">Total Focus Time</span>
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {Math.round(state.analytics.totalFocusTime)}m
          </div>
          <div className="text-xs text-accent">+12% this week</div>
        </div>

        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-text-secondary">Sessions</span>
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {state.analytics.totalSessions}
          </div>
          <div className="text-xs text-accent">+5 this week</div>
        </div>

        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-purple-500" />
            <span className="text-sm font-medium text-text-secondary">Avg Session</span>
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {Math.round(state.analytics.averageSessionLength)}m
          </div>
          <div className="text-xs text-accent">+3m improvement</div>
        </div>

        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Calendar className="w-5 h-5 text-orange-500" />
            <span className="text-sm font-medium text-text-secondary">Streak</span>
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {state.analytics.streakDays} days
          </div>
          <div className="text-xs text-accent">Keep it up!</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Weekly Chart */}
        <div className="lg:col-span-2 card">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Weekly Focus Time</h2>
          <div className="space-y-4">
            {weeklyData.map((day) => (
              <div key={day.day} className="flex items-center space-x-4">
                <div className="w-8 text-sm text-text-secondary font-medium">{day.day}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-3 relative">
                  <div
                    className="bg-primary h-3 rounded-full transition-all duration-500"
                    style={{ width: `${(day.minutes / maxMinutes) * 100}%` }}
                  />
                </div>
                <div className="w-12 text-sm text-text-primary font-medium text-right">
                  {day.minutes}m
                </div>
                <div className="w-16 text-xs text-text-secondary text-right">
                  {day.sessions} session{day.sessions !== 1 ? 's' : ''}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Focus Mode Breakdown */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Focus Modes</h3>
          <div className="space-y-4">
            {state.focusModes.map((mode, index) => {
              const usage = Math.floor(Math.random() * 50) + 10 // Mock data
              return (
                <div key={mode.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: mode.color }}
                    />
                    <span className="text-sm font-medium text-text-primary">{mode.name}</span>
                  </div>
                  <span className="text-sm text-text-secondary">{usage}%</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Recent Sessions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Sessions</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-sm font-medium text-text-secondary">Date</th>
                <th className="text-left py-2 text-sm font-medium text-text-secondary">Mode</th>
                <th className="text-left py-2 text-sm font-medium text-text-secondary">Duration</th>
                <th className="text-left py-2 text-sm font-medium text-text-secondary">Soundscape</th>
                <th className="text-left py-2 text-sm font-medium text-text-secondary">Status</th>
              </tr>
            </thead>
            <tbody>
              {state.sessions.slice(-10).reverse().map((session) => {
                const mode = state.focusModes.find(m => m.id === session.focusMode)
                const soundscape = state.soundscapes.find(s => s.id === session.soundscapeId)
                return (
                  <tr key={session.id} className="border-b border-gray-100">
                    <td className="py-3 text-sm text-text-primary">
                      {session.endTime ? new Date(session.endTime).toLocaleDateString() : 'Today'}
                    </td>
                    <td className="py-3">
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: mode?.color }}
                        />
                        <span className="text-sm text-text-primary">{mode?.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-sm text-text-primary">
                      {session.actualDuration ? `${Math.round(session.actualDuration)}m` : 'In progress'}
                    </td>
                    <td className="py-3 text-sm text-text-secondary">
                      {soundscape?.name || 'Unknown'}
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        session.status === 'completed' 
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {session.status}
                      </span>
                    </td>
                  </tr>
                )
              })}
              {state.sessions.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-text-secondary">
                    No sessions yet. Start your first focus session to see analytics!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}