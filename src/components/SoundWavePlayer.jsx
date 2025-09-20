import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, SkipForward, Heart } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function SoundWavePlayer({ variant = 'default' }) {
  const { state, actions } = useApp()
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef(null)

  const isCompact = variant === 'compact'

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', () => actions.pauseSoundscape())

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
    }
  }, [state.currentSoundscape])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (state.isPlaying && state.currentSoundscape) {
      audio.play().catch(console.error)
    } else {
      audio.pause()
    }
  }, [state.isPlaying, state.currentSoundscape])

  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      audio.volume = state.volume
    }
  }, [state.volume])

  const togglePlayback = () => {
    if (state.isPlaying) {
      actions.pauseSoundscape()
    } else if (state.currentSoundscape) {
      actions.playSoundscape(state.currentSoundscape)
    }
  }

  const handleVolumeChange = (e) => {
    actions.setVolume(parseFloat(e.target.value))
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!state.currentSoundscape) {
    return (
      <div className={`card ${isCompact ? 'p-4' : 'p-6'} text-center text-text-secondary`}>
        <div className="mb-4">
          <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
            <Play className="w-8 h-8" />
          </div>
        </div>
        <p>Select a soundscape to begin</p>
      </div>
    )
  }

  return (
    <div className={`card ${isCompact ? 'p-4' : 'p-6'}`}>
      <audio ref={audioRef} src={state.currentSoundscape.audioUrl} loop />
      
      {/* Album Art */}
      <div className="relative mb-4">
        <img
          src={state.currentSoundscape.image}
          alt={state.currentSoundscape.name}
          className={`w-full ${isCompact ? 'h-48' : 'h-64'} object-cover rounded-lg`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className={`font-semibold ${isCompact ? 'text-lg' : 'text-xl'}`}>
            {state.currentSoundscape.name}
          </h3>
          <p className="text-sm opacity-90">{state.currentSoundscape.description}</p>
        </div>
        
        {/* Premium Badge */}
        {state.currentSoundscape.premium && (
          <div className="absolute top-4 right-4">
            <span className="px-2 py-1 bg-accent text-white text-xs font-medium rounded-full">
              Premium
            </span>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-text-secondary mb-2">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-200"
            style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={togglePlayback}
            className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            {state.isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6 ml-1" />
            )}
          </button>
          
          {!isCompact && (
            <>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <SkipForward className="w-5 h-5 text-text-secondary" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Heart className="w-5 h-5 text-text-secondary" />
              </button>
            </>
          )}
        </div>

        {/* Volume Control */}
        <div className="flex items-center space-x-2">
          <Volume2 className="w-4 h-4 text-text-secondary" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={state.volume}
            onChange={handleVolumeChange}
            className="w-16 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      {/* Biofeedback Indicator */}
      {state.user.preferences.biofeedbackEnabled && (
        <div className="mt-4 p-3 bg-accent/10 rounded-lg">
          <div className="flex items-center space-x-2">
            <Heart className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">72 BPM</span>
            <span className="text-xs text-text-secondary">- Optimal focus detected</span>
          </div>
        </div>
      )}
    </div>
  )
}