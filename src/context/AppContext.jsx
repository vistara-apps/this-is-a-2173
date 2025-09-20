import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

// Initial state
const initialState = {
  user: {
    id: 'user-1',
    email: 'user@example.com',
    subscriptionTier: 'free', // free, individual, family, team
    preferences: {
      defaultFocusMode: 'deep-focus',
      biofeedbackEnabled: false,
      notificationsEnabled: true
    }
  },
  currentSession: null,
  sessions: [],
  soundscapes: [
    {
      id: 'forest-rain',
      name: 'Forest Rain',
      description: 'Gentle rainfall in a lush forest',
      category: 'nature',
      premium: false,
      audioUrl: '/audio/forest-rain.mp3',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop'
    },
    {
      id: 'ocean-waves',
      name: 'Ocean Waves',
      description: 'Calming ocean waves on a peaceful shore',
      category: 'nature',
      premium: false,
      audioUrl: '/audio/ocean-waves.mp3',
      image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&h=600&fit=crop'
    },
    {
      id: 'mountain-wind',
      name: 'Mountain Wind',
      description: 'Crisp mountain air and gentle breeze',
      category: 'nature',
      premium: true,
      audioUrl: '/audio/mountain-wind.mp3',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop'
    },
    {
      id: 'binaural-focus',
      name: 'Binaural Focus',
      description: 'Alpha waves for enhanced concentration',
      category: 'binaural',
      premium: true,
      audioUrl: '/audio/binaural-focus.mp3',
      image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&h=600&fit=crop'
    }
  ],
  focusModes: [
    {
      id: 'deep-focus',
      name: 'Deep Focus',
      description: 'Maximum concentration for complex tasks',
      duration: 90,
      breakDuration: 15,
      color: '#3B82F6'
    },
    {
      id: 'light-work',
      name: 'Light Work',
      description: 'Gentle focus for routine tasks',
      duration: 45,
      breakDuration: 10,
      color: '#10B981'
    },
    {
      id: 'creative-flow',
      name: 'Creative Flow',
      description: 'Inspiration for creative endeavors',
      duration: 60,
      breakDuration: 10,
      color: '#8B5CF6'
    },
    {
      id: 'relaxation',
      name: 'Relaxation',
      description: 'Wind down and recharge',
      duration: 30,
      breakDuration: 5,
      color: '#F59E0B'
    }
  ],
  teams: [],
  focusRooms: [],
  isPlaying: false,
  currentSoundscape: null,
  volume: 0.7,
  analytics: {
    totalSessions: 0,
    totalFocusTime: 0,
    averageSessionLength: 0,
    streakDays: 0,
    weeklyStats: []
  }
}

// Action types
const actionTypes = {
  SET_USER: 'SET_USER',
  START_SESSION: 'START_SESSION',
  END_SESSION: 'END_SESSION',
  PLAY_SOUNDSCAPE: 'PLAY_SOUNDSCAPE',
  PAUSE_SOUNDSCAPE: 'PAUSE_SOUNDSCAPE',
  SET_VOLUME: 'SET_VOLUME',
  UPDATE_ANALYTICS: 'UPDATE_ANALYTICS',
  CREATE_TEAM: 'CREATE_TEAM',
  JOIN_FOCUS_ROOM: 'JOIN_FOCUS_ROOM'
}

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case actionTypes.SET_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      }

    case actionTypes.START_SESSION:
      const newSession = {
        id: `session-${Date.now()}`,
        userId: state.user.id,
        startTime: new Date(),
        focusMode: action.payload.focusMode,
        soundscapeId: action.payload.soundscapeId,
        targetDuration: action.payload.duration,
        status: 'active'
      }
      return {
        ...state,
        currentSession: newSession,
        sessions: [...state.sessions, newSession]
      }

    case actionTypes.END_SESSION:
      const endedSession = {
        ...state.currentSession,
        endTime: new Date(),
        status: 'completed',
        actualDuration: action.payload.actualDuration
      }
      return {
        ...state,
        currentSession: null,
        sessions: state.sessions.map(s => 
          s.id === endedSession.id ? endedSession : s
        )
      }

    case actionTypes.PLAY_SOUNDSCAPE:
      return {
        ...state,
        isPlaying: true,
        currentSoundscape: action.payload
      }

    case actionTypes.PAUSE_SOUNDSCAPE:
      return {
        ...state,
        isPlaying: false
      }

    case actionTypes.SET_VOLUME:
      return {
        ...state,
        volume: action.payload
      }

    case actionTypes.UPDATE_ANALYTICS:
      return {
        ...state,
        analytics: { ...state.analytics, ...action.payload }
      }

    default:
      return state
  }
}

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Actions
  const actions = {
    setUser: (userData) => dispatch({ type: actionTypes.SET_USER, payload: userData }),
    
    startSession: (focusMode, soundscapeId, duration) => {
      dispatch({ 
        type: actionTypes.START_SESSION, 
        payload: { focusMode, soundscapeId, duration }
      })
    },
    
    endSession: (actualDuration) => {
      dispatch({ type: actionTypes.END_SESSION, payload: { actualDuration } })
    },
    
    playSoundscape: (soundscape) => {
      dispatch({ type: actionTypes.PLAY_SOUNDSCAPE, payload: soundscape })
    },
    
    pauseSoundscape: () => {
      dispatch({ type: actionTypes.PAUSE_SOUNDSCAPE })
    },
    
    setVolume: (volume) => {
      dispatch({ type: actionTypes.SET_VOLUME, payload: volume })
    },
    
    updateAnalytics: (analyticsData) => {
      dispatch({ type: actionTypes.UPDATE_ANALYTICS, payload: analyticsData })
    }
  }

  // Calculate analytics when sessions change
  useEffect(() => {
    const completedSessions = state.sessions.filter(s => s.status === 'completed')
    const totalFocusTime = completedSessions.reduce((total, session) => {
      return total + (session.actualDuration || 0)
    }, 0)
    
    const averageSessionLength = completedSessions.length > 0 
      ? totalFocusTime / completedSessions.length 
      : 0

    actions.updateAnalytics({
      totalSessions: completedSessions.length,
      totalFocusTime,
      averageSessionLength
    })
  }, [state.sessions])

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  )
}

// Hook to use context
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}