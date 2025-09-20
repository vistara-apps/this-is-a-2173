import React, { useState } from 'react'
import { Plus, Users, Play, Clock, UserPlus } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Teams() {
  const { state } = useApp()
  const [showCreateTeam, setShowCreateTeam] = useState(false)
  const [teamName, setTeamName] = useState('')

  // Mock team data
  const teams = [
    {
      id: 'team-1',
      name: 'Design Team',
      members: ['Alice', 'Bob', 'Charlie'],
      activeFocusRoom: {
        id: 'room-1',
        currentSoundscape: 'forest-rain',
        activeMembers: 2,
        sessionStarted: '2:30 PM'
      }
    },
    {
      id: 'team-2',
      name: 'Engineering',
      members: ['David', 'Eve', 'Frank', 'Grace'],
      activeFocusRoom: null
    }
  ]

  const createTeam = () => {
    if (teamName.trim()) {
      // In a real app, this would make an API call
      console.log('Creating team:', teamName)
      setTeamName('')
      setShowCreateTeam(false)
    }
  }

  const joinFocusRoom = (teamId) => {
    console.log('Joining focus room for team:', teamId)
  }

  const createFocusRoom = (teamId) => {
    console.log('Creating focus room for team:', teamId)
  }

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">Teams</h1>
          <p className="text-text-secondary">Collaborate and focus together with your team</p>
        </div>
        <button
          onClick={() => setShowCreateTeam(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Team</span>
        </button>
      </div>

      {/* Teams Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map((team) => (
          <div key={team.id} className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text-primary">{team.name}</h3>
              <div className="flex items-center space-x-1 text-text-secondary">
                <Users className="w-4 h-4" />
                <span className="text-sm">{team.members.length}</span>
              </div>
            </div>

            {/* Team Members */}
            <div className="mb-4">
              <div className="flex -space-x-2 mb-2">
                {team.members.slice(0, 4).map((member, index) => (
                  <div
                    key={member}
                    className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-xs font-medium border-2 border-surface"
                  >
                    {member[0]}
                  </div>
                ))}
                {team.members.length > 4 && (
                  <div className="w-8 h-8 bg-gray-200 text-text-secondary rounded-full flex items-center justify-center text-xs font-medium border-2 border-surface">
                    +{team.members.length - 4}
                  </div>
                )}
              </div>
              <div className="text-sm text-text-secondary">
                {team.members.slice(0, 3).join(', ')}
                {team.members.length > 3 && ` +${team.members.length - 3} more`}
              </div>
            </div>

            {/* Focus Room Status */}
            {team.activeFocusRoom ? (
              <div className="mb-4 p-3 bg-accent/10 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-accent">Active Focus Room</span>
                </div>
                <div className="text-xs text-text-secondary space-y-1">
                  <div className="flex items-center space-x-1">
                    <Users className="w-3 h-3" />
                    <span>{team.activeFocusRoom.activeMembers} members focusing</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>Started at {team.activeFocusRoom.sessionStarted}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="text-sm text-text-secondary text-center">
                  No active focus room
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-2">
              {team.activeFocusRoom ? (
                <button
                  onClick={() => joinFocusRoom(team.id)}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <Play className="w-4 h-4" />
                  <span>Join Focus Room</span>
                </button>
              ) : (
                <button
                  onClick={() => createFocusRoom(team.id)}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Start Focus Room</span>
                </button>
              )}
              <button className="btn-secondary w-full flex items-center justify-center space-x-2">
                <UserPlus className="w-4 h-4" />
                <span>Invite Members</span>
              </button>
            </div>
          </div>
        ))}

        {/* Create Team Card */}
        <div className="card border-2 border-dashed border-gray-300 hover:border-primary transition-colors cursor-pointer"
             onClick={() => setShowCreateTeam(true)}>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Plus className="w-8 h-8 text-text-secondary mb-3" />
            <h3 className="font-medium text-text-primary mb-1">Create New Team</h3>
            <p className="text-sm text-text-secondary">Start collaborating with your colleagues</p>
          </div>
        </div>
      </div>

      {/* Active Focus Rooms */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Active Focus Rooms</h2>
        <div className="space-y-4">
          {teams.filter(t => t.activeFocusRoom).map((team) => (
            <div key={team.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary text-white rounded-lg flex items-center justify-center font-semibold">
                  {team.name[0]}
                </div>
                <div>
                  <h3 className="font-medium text-text-primary">{team.name}</h3>
                  <div className="flex items-center space-x-3 text-sm text-text-secondary">
                    <span>{team.activeFocusRoom.activeMembers} members</span>
                    <span>•</span>
                    <span>Started {team.activeFocusRoom.sessionStarted}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => joinFocusRoom(team.id)}
                className="btn-primary"
              >
                Join
              </button>
            </div>
          ))}
          {teams.filter(t => t.activeFocusRoom).length === 0 && (
            <div className="text-center py-8 text-text-secondary">
              No active focus rooms. Create one to start collaborating!
            </div>
          )}
        </div>
      </div>

      {/* Create Team Modal */}
      {showCreateTeam && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Create New Team</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Team Name
                </label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Enter team name"
                  className="input-field"
                />
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={createTeam}
                className="btn-primary flex-1"
                disabled={!teamName.trim()}
              >
                Create Team
              </button>
              <button
                onClick={() => {
                  setShowCreateTeam(false)
                  setTeamName('')
                }}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}