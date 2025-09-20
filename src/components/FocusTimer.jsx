import React, { useState, useEffect } from 'react'
import { Play, Pause, Square, RotateCcw } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function FocusTimer({ variant = 'active' }) {
  const { state, actions } = useApp()
  const [timeLeft, setTimeLeft] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionStartTime, setSessionStartTime] = useState(null)

  useEffect(() => {
    if (state.currentSession && !sessionStartTime) {
      const duration = state.focusModes.find(m => m.id === state.currentSession.focusMode)?.duration || 25
      setTimeLeft(duration * 60)
      setSessionStartTime(Date.now())
    }
  }, [state.currentSession])

  useEffect(() => {
    let interval = null
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1)
      }, 1000)
    } else if (timeLeft === 0 && isRunning) {
      // Session completed
      setIsRunning(false)
      const actualDuration = sessionStartTime ? (Date.now() - sessionStartTime) / 1000 / 60 : 0
      actions.endSession(actualDuration)
      setSessionStartTime(null)
    }
    return () => clearInterval(interval)
  }, [isRunning, timeLeft, sessionStartTime, actions])

  const startTimer = () => {
    setIsRunning(true)
  }

  const pauseTimer = () => {
    setIsRunning(false)
  }

  const stopTimer = () => {
    setIsRunning(false)
    if (sessionStartTime) {
      const actualDuration = (Date.now() - sessionStartTime) / 1000 / 60
      actions.endSession(actualDuration)
      setSessionStartTime(null)
    }
  }

  const resetTimer = () => {
    setIsRunning(false)
    if (state.currentSession) {
      const duration = state.focusModes.find(m => m.id === state.currentSession.focusMode)?.duration || 25
      setTimeLeft(duration * 60)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getProgress = () => {
    if (!state.currentSession) return 0
    const duration = state.focusModes.find(m => m.id === state.currentSession.focusMode)?.duration || 25
    const totalSeconds = duration * 60
    return ((totalSeconds - timeLeft) / totalSeconds) * 100
  }

  if (!state.currentSession) {
    return (
      <div className="card p-6 text-center">
        <div className="w-32 h-32 mx-auto border-4 border-gray-200 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl font-mono text-text-secondary">00:00</span>
        </div>
        <p className="text-text-secondary">Start a focus session to begin timing</p>
      </div>
    )
  }

  const currentMode = state.focusModes.find(m => m.id === state.currentSession.focusMode)

  return (
    <div className="card p-6 text-center">
      {/* Progress Circle */}
      <div className="relative w-48 h-48 mx-auto mb-6">
        <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            className="text-gray-200"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - getProgress() / 100)}`}
            className="text-primary transition-all duration-300 ease-in-out"
            strokeLinecap="round"
          />
        </svg>
        
        {/* Timer display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-mono font-bold text-text-primary">
            {formatTime(timeLeft)}
          </div>
          <div className="text-sm text-text-secondary mt-1">
            {currentMode?.name}
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="mb-6">
        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
          variant === 'active' && isRunning
            ? 'bg-accent/10 text-accent'
            : variant === 'paused'
            ? 'bg-yellow-100 text-yellow-800'
            : variant === 'finished'
            ? 'bg-green-100 text-green-800'
            : 'bg-gray-100 text-gray-600'
        }`}>
          {variant === 'active' && isRunning ? (
            <>
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse mr-2" />
              Focus Session Active
            </>
          ) : variant === 'paused' ? (
            'Session Paused'
          ) : variant === 'finished' ? (
            'Session Completed!'
          ) : (
            'Ready to Focus'
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-3">
        {!isRunning ? (
          <button
            onClick={startTimer}
            className="btn-primary flex items-center space-x-2"
          >
            <Play className="w-4 h-4" />
            <span>Start</span>
          </button>
        ) : (
          <button
            onClick={pauseTimer}
            className="btn-secondary flex items-center space-x-2"
          >
            <Pause className="w-4 h-4" />
            <span>Pause</span>
          </button>
        )}
        
        <button
          onClick={stopTimer}
          className="btn-secondary flex items-center space-x-2"
          disabled={!state.currentSession}
        >
          <Square className="w-4 h-4" />
          <span>Stop</span>
        </button>
        
        <button
          onClick={resetTimer}
          className="p-3 hover:bg-gray-100 rounded-lg transition-colors"
          disabled={isRunning}
        >
          <RotateCcw className="w-4 h-4 text-text-secondary" />
        </button>
      </div>

      {/* Session Info */}
      {currentMode && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-text-secondary">Duration</span>
              <div className="font-medium">{currentMode.duration} min</div>
            </div>
            <div>
              <span className="text-text-secondary">Break</span>
              <div className="font-medium">{currentMode.breakDuration} min</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}