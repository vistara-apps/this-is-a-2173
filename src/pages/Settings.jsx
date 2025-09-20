import React from 'react'
import { Bell, Heart, Calendar, Volume2, User, Crown, CreditCard } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Settings() {
  const { state, actions } = useApp()

  const updatePreference = (key, value) => {
    actions.setUser({
      preferences: {
        ...state.user.preferences,
        [key]: value
      }
    })
  }

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">Settings</h1>
        <p className="text-text-secondary">Customize your FocusFlow experience</p>
      </div>

      {/* Account Section */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-6">
          <User className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-text-primary">Account</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-text-primary">Email</h3>
              <p className="text-sm text-text-secondary">{state.user.email}</p>
            </div>
            <button className="btn-secondary">Change</button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-text-primary">Subscription</h3>
              <p className="text-sm text-text-secondary capitalize">
                {state.user.subscriptionTier} plan
              </p>
            </div>
            {state.user.subscriptionTier === 'free' ? (
              <button className="btn-primary flex items-center space-x-2">
                <Crown className="w-4 h-4" />
                <span>Upgrade</span>
              </button>
            ) : (
              <button className="btn-secondary flex items-center space-x-2">
                <CreditCard className="w-4 h-4" />
                <span>Manage</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-6">
          <Bell className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-text-primary">Preferences</h2>
        </div>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-text-primary">Notifications</h3>
              <p className="text-sm text-text-secondary">Get notified about session reminders and breaks</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={state.user.preferences.notificationsEnabled}
                onChange={(e) => updatePreference('notificationsEnabled', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Heart className="w-5 h-5 text-accent" />
              <div>
                <h3 className="font-medium text-text-primary">Biofeedback Integration</h3>
                <p className="text-sm text-text-secondary">Connect wearable devices for personalized soundscapes</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={state.user.preferences.biofeedbackEnabled}
                onChange={(e) => updatePreference('biofeedbackEnabled', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div>
            <div className="flex items-center space-x-3 mb-3">
              <Volume2 className="w-5 h-5 text-primary" />
              <h3 className="font-medium text-text-primary">Default Volume</h3>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={state.volume}
              onChange={(e) => actions.setVolume(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-text-secondary mt-1">
              <span>0%</span>
              <span>{Math.round(state.volume * 100)}%</span>
              <span>100%</span>
            </div>
          </div>

          <div>
            <h3 className="font-medium text-text-primary mb-3">Default Focus Mode</h3>
            <select
              value={state.user.preferences.defaultFocusMode}
              onChange={(e) => updatePreference('defaultFocusMode', e.target.value)}
              className="input-field"
            >
              {state.focusModes.map((mode) => (
                <option key={mode.id} value={mode.id}>{mode.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Integrations Section */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-6">
          <Calendar className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-text-primary">Integrations</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-text-primary">Google Calendar</h3>
                <p className="text-sm text-text-secondary">Sync focus sessions with your calendar</p>
              </div>
            </div>
            <button className="btn-secondary">Connect</button>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-text-primary">Apple Health</h3>
                <p className="text-sm text-text-secondary">Monitor heart rate for biofeedback</p>
              </div>
            </div>
            <button className="btn-secondary">Connect</button>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-text-primary">Google Fit</h3>
                <p className="text-sm text-text-secondary">Track fitness data for better insights</p>
              </div>
            </div>
            <button className="btn-secondary">Connect</button>
          </div>
        </div>
      </div>

      {/* Data & Privacy */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Data & Privacy</h2>
        
        <div className="space-y-4">
          <button className="btn-secondary w-full">Export My Data</button>
          <button className="btn-secondary w-full">Privacy Policy</button>
          <button className="btn-secondary w-full">Terms of Service</button>
          <button className="text-red-600 hover:text-red-700 font-medium w-full py-2">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  )
}