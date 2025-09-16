import React, { useState } from 'react'
import { 
  Download, 
  Smartphone, 
  Monitor, 
  Video,
  Settings,
  CheckCircle,
  Clock
} from 'lucide-react'
import { useProject } from '../contexts/ProjectContext'

export const ExportSettings = ({ variant = 'presets' }) => {
  const { currentProject, exportVideo, isProcessing } = useProject()
  const [selectedPreset, setSelectedPreset] = useState('instagram-reel')
  const [customSettings, setCustomSettings] = useState({
    width: 1080,
    height: 1920,
    quality: 'high',
    format: 'mp4'
  })
  const [showCustom, setShowCustom] = useState(false)

  const presets = [
    {
      id: 'instagram-reel',
      name: 'Instagram Reel',
      icon: Smartphone,
      dimensions: '1080x1920',
      aspectRatio: '9:16',
      format: 'MP4',
      description: 'Optimized for Instagram Reels and Stories',
      recommended: true
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      icon: Smartphone,
      dimensions: '1080x1920',
      aspectRatio: '9:16',
      format: 'MP4',
      description: 'Perfect for TikTok videos',
      recommended: true
    },
    {
      id: 'youtube-shorts',
      name: 'YouTube Shorts',
      icon: Video,
      dimensions: '1080x1920',
      aspectRatio: '9:16',
      format: 'MP4',
      description: 'Optimized for YouTube Shorts',
      recommended: true
    },
    {
      id: 'youtube-standard',
      name: 'YouTube Standard',
      icon: Monitor,
      dimensions: '1920x1080',
      aspectRatio: '16:9',
      format: 'MP4',
      description: 'Standard YouTube video format'
    },
    {
      id: 'twitter',
      name: 'Twitter/X',
      icon: Smartphone,
      dimensions: '1280x720',
      aspectRatio: '16:9',
      format: 'MP4',
      description: 'Optimized for Twitter video posts'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: Monitor,
      dimensions: '1920x1080',
      aspectRatio: '16:9',
      format: 'MP4',
      description: 'Professional video format for LinkedIn'
    }
  ]

  const qualityOptions = [
    { value: 'low', label: 'Low (Fast export)', description: '720p, smaller file size' },
    { value: 'medium', label: 'Medium (Balanced)', description: '1080p, good quality' },
    { value: 'high', label: 'High (Best quality)', description: '1080p+, larger file size' }
  ]

  const handleExport = async () => {
    if (!currentProject) return
    
    const preset = presets.find(p => p.id === selectedPreset)
    await exportVideo(preset?.name || 'Custom')
  }

  if (!currentProject) return null

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-dark-text">
          Export Settings
        </h3>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowCustom(!showCustom)}
            className={`
              p-2 rounded-md transition-colors
              ${showCustom 
                ? 'bg-accent text-white' 
                : 'bg-dark-surface-hover text-dark-text hover:text-white'
              }
            `}
          >
            <Settings className="w-4 h-4" />
          </button>
          
          <button
            onClick={handleExport}
            disabled={isProcessing}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isProcessing ? 'Exporting...' : 'Export Video'}</span>
          </button>
        </div>
      </div>

      {/* Export Progress */}
      {isProcessing && (
        <div className="card bg-dark-surface-hover">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h4 className="text-md font-medium text-dark-text mb-2">
              Exporting your video
            </h4>
            <p className="text-dark-text-secondary mb-4">
              Processing video with your selected settings...
            </p>
            <div className="w-full bg-dark-surface rounded-full h-2">
              <div className="bg-accent h-2 rounded-full w-1/3 animate-pulse" />
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-auto space-y-6">
        {/* Preset Selection */}
        {!showCustom && (
          <div>
            <h4 className="text-md font-medium text-dark-text mb-4">
              Choose Export Preset
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {presets.map((preset) => {
                const Icon = preset.icon
                const isSelected = selectedPreset === preset.id
                
                return (
                  <button
                    key={preset.id}
                    onClick={() => setSelectedPreset(preset.id)}
                    className={`
                      p-4 rounded-lg border-2 text-left transition-all hover:scale-105
                      ${isSelected
                        ? 'border-accent bg-accent bg-opacity-10'
                        : 'border-dark-border bg-dark-surface-hover hover:border-accent'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Icon className={`w-5 h-5 ${isSelected ? 'text-accent' : 'text-dark-text'}`} />
                      {preset.recommended && (
                        <span className="text-xs bg-accent text-white px-2 py-1 rounded-full">
                          Recommended
                        </span>
                      )}
                      {isSelected && (
                        <CheckCircle className="w-5 h-5 text-accent" />
                      )}
                    </div>
                    
                    <h5 className="font-medium text-dark-text mb-1">
                      {preset.name}
                    </h5>
                    
                    <div className="text-xs text-dark-text-secondary space-y-1 mb-2">
                      <div>{preset.dimensions} • {preset.aspectRatio}</div>
                      <div>{preset.format}</div>
                    </div>
                    
                    <p className="text-xs text-dark-text-secondary">
                      {preset.description}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Custom Settings */}
        {showCustom && (
          <div className="space-y-6">
            <h4 className="text-md font-medium text-dark-text">
              Custom Export Settings
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                    Resolution
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={customSettings.width}
                      onChange={(e) => setCustomSettings(prev => ({
                        ...prev,
                        width: parseInt(e.target.value)
                      }))}
                      className="input"
                      placeholder="Width"
                    />
                    <input
                      type="number"
                      value={customSettings.height}
                      onChange={(e) => setCustomSettings(prev => ({
                        ...prev,
                        height: parseInt(e.target.value)
                      }))}
                      className="input"
                      placeholder="Height"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                    Format
                  </label>
                  <select
                    value={customSettings.format}
                    onChange={(e) => setCustomSettings(prev => ({
                      ...prev,
                      format: e.target.value
                    }))}
                    className="w-full p-2 bg-dark-surface border border-dark-border rounded text-dark-text"
                  >
                    <option value="mp4">MP4</option>
                    <option value="mov">MOV</option>
                    <option value="avi">AVI</option>
                    <option value="webm">WebM</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                  Quality
                </label>
                <div className="space-y-2">
                  {qualityOptions.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-start space-x-3 p-3 rounded-lg bg-dark-surface-hover cursor-pointer hover:bg-dark-surface"
                    >
                      <input
                        type="radio"
                        name="quality"
                        value={option.value}
                        checked={customSettings.quality === option.value}
                        onChange={(e) => setCustomSettings(prev => ({
                          ...prev,
                          quality: e.target.value
                        }))}
                        className="mt-1"
                      />
                      <div>
                        <div className="font-medium text-dark-text text-sm">
                          {option.label}
                        </div>
                        <div className="text-xs text-dark-text-secondary">
                          {option.description}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Export Info */}
        <div className="card bg-dark-surface-hover">
          <h5 className="font-medium text-dark-text mb-3 flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>Export Information</span>
          </h5>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-dark-text-secondary">Original Duration:</span>
              <div className="font-medium text-dark-text">0:45</div>
            </div>
            <div>
              <span className="text-dark-text-secondary">Estimated Size:</span>
              <div className="font-medium text-dark-text">~25 MB</div>
            </div>
            <div>
              <span className="text-dark-text-secondary">Export Time:</span>
              <div className="font-medium text-dark-text">~2 minutes</div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-dark-surface rounded-md">
            <p className="text-xs text-dark-text-secondary">
              <strong>Tip:</strong> Higher quality settings will result in larger file sizes and longer export times. 
              For social media, medium quality is usually sufficient.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}