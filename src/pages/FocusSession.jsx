import React, { useState } from 'react'
import { ArrowLeft, Settings, Volume2, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import FocusTimer from '../components/FocusTimer'
import SoundWavePlayer from '../components/SoundWavePlayer'

export default function FocusSession() {
  const { state, actions } = useApp()
  const [selectedMode, setSelectedMode] = useState(state.focusModes[0])
  const [selectedSoundscape, setSelectedSoundscape] = useState(state.soundscapes[0])
  const [showSettings, setShowSettings] = useState(false)

  const startSession = () => {
    actions.playSoundscape(selectedSoundscape)
    actions.startSession(selectedMode.id, selectedSoundscape.id, selectedMode.duration)
  }

  const handleSoundscapeSelect = (soundscape) => {
    if (soundscape.premium && state.user.subscriptionTier === 'free') {
      alert('This is a premium soundscape. Upgrade to access premium content!')
      return
    }
    setSelectedSoundscape(soundscape)
    actions.playSoundscape(soundscape)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <Link to="/" className="p-2 hover:bg-white/20 rounded-lg transition-colors">
          <ArrowLeft className="w-6 h-6 text-text-primary" />
        </Link>
        <h1 className="text-lg font-semibold text-text-primary">Focus Session</h1>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="p-2 hover:bg-white/20 rounded-lg transition-colors"
        >
          <Settings className="w-6 h-6 text-text-primary" />
        </button>
      </div>

      <div className="max-w-4xl mx-auto p-4">
        {!state.currentSession ? (
          // Session Setup
          <div className="space-y-6">
            {/* Focus Mode Selection */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Choose Your Focus Mode</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {state.focusModes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setSelectedMode(mode)}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                      selectedMode.id === mode.id
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div
                      className="w-4 h-4 rounded-full mb-3"
                      style={{ backgroundColor: mode.color }}
                    />
                    <h3 className="font-medium text-text-primary mb-1">{mode.name}</h3>
                    <p className="text-sm text-text-secondary mb-2">{mode.description}</p>
                    <div className="text-xs text-text-secondary">
                      {mode.duration} minutes
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Soundscape Selection */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Select Soundscape</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {state.soundscapes.map((soundscape) => (
                  <button
                    key={soundscape.id}
                    onClick={() => handleSoundscapeSelect(soundscape)}
                    className={`relative group overflow-hidden rounded-lg ${
                      selectedSoundscape.id === soundscape.id ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    <img
                      src={soundscape.image}
                      alt={soundscape.name}
                      className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 text-white">
                      <h3 className="font-medium text-sm">{soundscape.name}</h3>
                      <p className="text-xs opacity-90">{soundscape.description}</p>
                    </div>
                    {soundscape.premium && (
                      <div className="absolute top-2 right-2">
                        <span className="px-2 py-1 bg-accent text-white text-xs font-medium rounded-full">
                          Premium
                        </span>
                      </div>
                    )}
                    {selectedSoundscape.id === soundscape.id && (
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                          <Volume2 className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Start Session */}
            <div className="text-center">
              <button
                onClick={startSession}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Focus Session
              </button>
              <p className="text-sm text-text-secondary mt-2">
                {selectedMode.duration} minute {selectedMode.name.toLowerCase()} with {selectedSoundscape.name}
              </p>
            </div>
          </div>
        ) : (
          // Active Session
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Timer */}
            <div className="flex items-center justify-center">
              <FocusTimer variant="active" />
            </div>

            {/* Audio Player */}
            <div className="space-y-6">
              <SoundWavePlayer />
              
              {/* Session Stats */}
              <div className="card">
                <h3 className="font-semibold text-text-primary mb-4">Session Insights</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Mode</span>
                    <span className="font-medium">
                      {state.focusModes.find(m => m.id === state.currentSession.focusMode)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Started</span>
                    <span className="font-medium">
                      {new Date(state.currentSession.startTime).toLocaleTimeString()}
                    </span>
                  </div>
                  {state.user.preferences.biofeedbackEnabled && (
                    <div className="flex justify-between items-center">
                      <span className="text-text-secondary flex items-center">
                        <Heart className="w-4 h-4 mr-1" />
                        Heart Rate
                      </span>
                      <span className="font-medium text-accent">72 BPM</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Panel */}
        {showSettings && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-surface rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Session Settings</h3>
              
              <div className="space-y-4">
                <label className="flex items-center justify-between">
                  <span className="text-text-primary">Biofeedback Integration</span>
                  <input
                    type="checkbox"
                    checked={state.user.preferences.biofeedbackEnabled}
                    onChange={(e) => actions.setUser({
                      preferences: {
                        ...state.user.preferences,
                        biofeedbackEnabled: e.target.checked
                      }
                    })}
                    className="rounded"
                  />
                </label>
                
                <label className="flex items-center justify-between">
                  <span className="text-text-primary">Notifications</span>
                  <input
                    type="checkbox"
                    checked={state.user.preferences.notificationsEnabled}
                    onChange={(e) => actions.setUser({
                      preferences: {
                        ...state.user.preferences,
                        notificationsEnabled: e.target.checked
                      }
                    })}
                    className="rounded"
                  />
                </label>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowSettings(false)}
                  className="btn-primary flex-1"
                >
                  Save
                </button>
                <button
                  onClick={() => setShowSettings(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}