import React, { useState } from 'react'
import { 
  Play, 
  Wand2, 
  Settings, 
  Type, 
  Palette,
  Plus,
  Edit,
  Trash2
} from 'lucide-react'
import { useProject } from '../contexts/ProjectContext'
import { clsx } from 'clsx'

export const SubtitleEditor = ({ variant = 'inline' }) => {
  const { 
    currentProject, 
    subtitles, 
    generateSubtitles, 
    isProcessing, 
    updateProject,
    setSubtitles 
  } = useProject()
  
  const [showSettings, setShowSettings] = useState(false)
  const [editingSubtitle, setEditingSubtitle] = useState(null)

  const handleGenerateSubtitles = async () => {
    await generateSubtitles()
  }

  const handleSubtitleSettingsChange = (key, value) => {
    if (!currentProject) return
    
    const newSettings = {
      ...currentProject.subtitleSettings,
      [key]: value
    }
    
    updateProject({ subtitleSettings: newSettings })
  }

  const handleAddSubtitle = () => {
    const newSubtitle = {
      id: Date.now(),
      start: 0,
      end: 3,
      text: 'New subtitle'
    }
    setSubtitles([...subtitles, newSubtitle])
    setEditingSubtitle(newSubtitle.id)
  }

  const handleEditSubtitle = (id, updates) => {
    setSubtitles(subtitles.map(sub => 
      sub.id === id ? { ...sub, ...updates } : sub
    ))
  }

  const handleDeleteSubtitle = (id) => {
    setSubtitles(subtitles.filter(sub => sub.id !== id))
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!currentProject) return null

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-dark-text">
          Subtitle Editor
        </h3>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className={clsx(
              "p-2 rounded-md transition-colors",
              showSettings 
                ? "bg-accent text-white" 
                : "bg-dark-surface-hover text-dark-text hover:text-white"
            )}
          >
            <Settings className="w-4 h-4" />
          </button>
          
          {subtitles.length === 0 ? (
            <button
              onClick={handleGenerateSubtitles}
              disabled={isProcessing}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50"
            >
              <Wand2 className="w-4 h-4" />
              <span>{isProcessing ? 'Generating...' : 'Generate Subtitles'}</span>
            </button>
          ) : (
            <button
              onClick={handleAddSubtitle}
              className="btn-outline flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Subtitle</span>
            </button>
          )}
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="card bg-dark-surface-hover">
          <h4 className="text-md font-medium text-dark-text mb-4 flex items-center space-x-2">
            <Type className="w-4 h-4" />
            <span>Subtitle Styling</span>
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                Font Size
              </label>
              <input
                type="range"
                min="16"
                max="48"
                value={currentProject.subtitleSettings.fontSize}
                onChange={(e) => handleSubtitleSettingsChange('fontSize', parseInt(e.target.value))}
                className="w-full"
              />
              <span className="text-xs text-dark-text-secondary">
                {currentProject.subtitleSettings.fontSize}px
              </span>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                Text Color
              </label>
              <input
                type="color"
                value={currentProject.subtitleSettings.fontColor}
                onChange={(e) => handleSubtitleSettingsChange('fontColor', e.target.value)}
                className="w-full h-10 rounded border border-dark-border"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                Background
              </label>
              <input
                type="color"
                value={currentProject.subtitleSettings.backgroundColor}
                onChange={(e) => handleSubtitleSettingsChange('backgroundColor', e.target.value)}
                className="w-full h-10 rounded border border-dark-border"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                Position
              </label>
              <select
                value={currentProject.subtitleSettings.position}
                onChange={(e) => handleSubtitleSettingsChange('position', e.target.value)}
                className="w-full p-2 bg-dark-surface border border-dark-border rounded text-dark-text"
              >
                <option value="top">Top</option>
                <option value="center">Center</option>
                <option value="bottom">Bottom</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Subtitle List */}
      <div className="flex-1 overflow-auto">
        {isProcessing ? (
          <div className="flex items-center justify-center h-32">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
              <p className="text-dark-text-secondary">Generating subtitles with AI...</p>
            </div>
          </div>
        ) : subtitles.length === 0 ? (
          <div className="text-center py-12">
            <Wand2 className="w-12 h-12 text-dark-text-secondary mx-auto mb-4" />
            <h4 className="text-lg font-medium text-dark-text mb-2">
              No subtitles yet
            </h4>
            <p className="text-dark-text-secondary mb-4">
              Generate subtitles automatically using AI or add them manually
            </p>
            <button
              onClick={handleGenerateSubtitles}
              className="btn-primary"
            >
              Generate Subtitles
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {subtitles.map((subtitle) => (
              <div
                key={subtitle.id}
                className="bg-dark-surface-hover rounded-lg p-4 border border-dark-border"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3 text-sm text-dark-text-secondary">
                    <span>{formatTime(subtitle.start)} - {formatTime(subtitle.end)}</span>
                    <span>•</span>
                    <span>{subtitle.end - subtitle.start}s</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setEditingSubtitle(
                        editingSubtitle === subtitle.id ? null : subtitle.id
                      )}
                      className="p-1 text-dark-text-secondary hover:text-dark-text"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteSubtitle(subtitle.id)}
                      className="p-1 text-dark-text-secondary hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                {editingSubtitle === subtitle.id ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-dark-text-secondary mb-1">
                          Start (seconds)
                        </label>
                        <input
                          type="number"
                          value={subtitle.start}
                          onChange={(e) => handleEditSubtitle(subtitle.id, { 
                            start: parseFloat(e.target.value) 
                          })}
                          className="w-full p-2 bg-dark-surface border border-dark-border rounded text-dark-text text-sm"
                          step="0.1"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-dark-text-secondary mb-1">
                          End (seconds)
                        </label>
                        <input
                          type="number"
                          value={subtitle.end}
                          onChange={(e) => handleEditSubtitle(subtitle.id, { 
                            end: parseFloat(e.target.value) 
                          })}
                          className="w-full p-2 bg-dark-surface border border-dark-border rounded text-dark-text text-sm"
                          step="0.1"
                        />
                      </div>
                    </div>
                    
                    <textarea
                      value={subtitle.text}
                      onChange={(e) => handleEditSubtitle(subtitle.id, { text: e.target.value })}
                      className="w-full p-3 bg-dark-surface border border-dark-border rounded text-dark-text resize-none"
                      rows="2"
                      placeholder="Subtitle text..."
                    />
                  </div>
                ) : (
                  <p className="text-dark-text leading-relaxed">
                    {subtitle.text}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}