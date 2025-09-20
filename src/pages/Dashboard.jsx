import React from 'react'
import { Link } from 'react-router-dom'
import { Play, TrendingUp, Users, Star, Lock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import SoundWavePlayer from '../components/SoundWavePlayer'

export default function Dashboard() {
  const { state, actions } = useApp()

  const startQuickSession = (focusMode) => {
    const defaultSoundscape = state.soundscapes.find(s => !s.premium) || state.soundscapes[0]
    actions.playSoundscape(defaultSoundscape)
    actions.startSession(focusMode.id, defaultSoundscape.id, focusMode.duration)
  }

  const selectSoundscape = (soundscape) => {
    if (soundscape.premium && state.user.subscriptionTier === 'free') {
      alert('This is a premium soundscape. Upgrade to access premium content!')
      return
    }
    actions.playSoundscape(soundscape)
  }

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto space-y-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
          Welcome back, {state.user.email.split('@')[0]}!
        </h1>
        <p className="text-text-secondary">
          Ready to enhance your focus and productivity?
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-primary mb-1">
            {state.analytics.totalSessions}
          </div>
          <div className="text-sm text-text-secondary">Total Sessions</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-accent mb-1">
            {Math.round(state.analytics.totalFocusTime)}m
          </div>
          <div className="text-sm text-text-secondary">Focus Time</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-purple-500 mb-1">
            {state.analytics.streakDays}
          </div>
          <div className="text-sm text-text-secondary">Day Streak</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-orange-500 mb-1">
            {Math.round(state.analytics.averageSessionLength)}m
          </div>
          <div className="text-sm text-text-secondary">Avg Session</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Focus Actions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Start</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {state.focusModes.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => startQuickSession(mode)}
                  className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all duration-200 text-left group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-text-primary group-hover:text-primary">
                      {mode.name}
                    </h3>
                    <Play className="w-5 h-5 text-text-secondary group-hover:text-primary" />
                  </div>
                  <p className="text-sm text-text-secondary mb-2">{mode.description}</p>
                  <div className="text-xs text-text-secondary">
                    {mode.duration} min focus • {mode.breakDuration} min break
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Soundscape Library */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-text-primary">Soundscapes</h2>
              <Link to="/session" className="text-primary hover:text-primary/80 text-sm font-medium">
                View All
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {state.soundscapes.slice(0, 4).map((soundscape) => (
                <button
                  key={soundscape.id}
                  onClick={() => selectSoundscape(soundscape)}
                  className="relative group overflow-hidden rounded-lg"
                >
                  <img
                    src={soundscape.image}
                    alt={soundscape.name}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="font-medium text-sm">{soundscape.name}</h3>
                    <p className="text-xs opacity-90">{soundscape.category}</p>
                  </div>
                  {soundscape.premium && (
                    <div className="absolute top-2 right-2">
                      {state.user.subscriptionTier === 'free' ? (
                        <Lock className="w-4 h-4 text-white" />
                      ) : (
                        <Star className="w-4 h-4 text-accent" />
                      )}
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Play className="w-5 h-5 text-white ml-1" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Current Session / Player */}
        <div className="space-y-6">
          <SoundWavePlayer variant="compact" />
          
          {/* Recent Activity */}
          <div className="card">
            <h3 className="font-semibold text-text-primary mb-4">Recent Sessions</h3>
            <div className="space-y-3">
              {state.sessions.slice(-3).reverse().map((session, index) => (
                <div key={session.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div>
                    <div className="text-sm font-medium text-text-primary">
                      {state.focusModes.find(m => m.id === session.focusMode)?.name}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {session.endTime ? new Date(session.endTime).toLocaleDateString() : 'Active'}
                    </div>
                  </div>
                  <div className="text-sm text-text-secondary">
                    {session.actualDuration ? `${Math.round(session.actualDuration)}m` : 'In progress'}
                  </div>
                </div>
              ))}
              {state.sessions.length === 0 && (
                <div className="text-center py-4 text-text-secondary text-sm">
                  No sessions yet. Start your first focus session!
                </div>
              )}
            </div>
          </div>

          {/* Upgrade CTA for free users */}
          {state.user.subscriptionTier === 'free' && (
            <div className="card bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <h3 className="font-semibold text-text-primary mb-2">Unlock Premium</h3>
              <p className="text-sm text-text-secondary mb-4">
                Get access to exclusive soundscapes, advanced analytics, and more.
              </p>
              <button className="btn-primary w-full">
                Upgrade Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}