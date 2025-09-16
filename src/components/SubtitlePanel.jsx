import React, { useState } from 'react'
import { 
  Type, 
  Palette, 
  AlignCenter, 
  AlignLeft, 
  AlignRight, 
  Eye, 
  EyeOff,
  Plus,
  Trash2,
  Edit3
} from 'lucide-react'
import Button from './ui/Button'
import Input from './ui/Input'

export default function SubtitlePanel({ 
  subtitles, 
  setSubtitles, 
  currentTime,
  showSubtitles,
  setShowSubtitles 
}) {
  const [selectedSubtitle, setSelectedSubtitle] = useState(null)
  const [subtitleStyle, setSubtitleStyle] = useState({
    fontSize: 18,
    fontColor: '#ffffff',
    backgroundColor: '#000000',
    alignment: 'center',
    fontWeight: 'normal'
  })

  const updateSubtitle = (id, updates) => {
    setSubtitles(prev => prev.map(sub => 
      sub.id === id ? { ...sub, ...updates } : sub
    ))
  }

  const deleteSubtitle = (id) => {
    setSubtitles(prev => prev.filter(sub => sub.id !== id))
    setSelectedSubtitle(null)
  }

  const addSubtitle = () => {
    const newSubtitle = {
      id: Date.now(),
      text: "New subtitle",
      startTime: currentTime,
      endTime: currentTime + 2
    }
    setSubtitles(prev => [...prev, newSubtitle])
  }

  return (
    <div className="w-80 bg-dark-surface border-l border-dark-border flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-dark-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-dark-text">Subtitles</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSubtitles(!showSubtitles)}
            >
              {showSubtitles ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </Button>
            <Button variant="outline" size="sm" onClick={addSubtitle}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Style Controls */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-dark-text-secondary mb-1">Font Size</label>
              <Input
                type="number"
                value={subtitleStyle.fontSize}
                onChange={(e) => setSubtitleStyle(prev => ({ ...prev, fontSize: parseInt(e.target.value) }))}
                className="text-xs"
              />
            </div>
            <div>
              <label className="block text-xs text-dark-text-secondary mb-1">Weight</label>
              <select 
                className="w-full bg-dark-bg border border-dark-border rounded px-2 py-1 text-xs text-dark-text"
                value={subtitleStyle.fontWeight}
                onChange={(e) => setSubtitleStyle(prev => ({ ...prev, fontWeight: e.target.value }))}
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-dark-text-secondary mb-1">Text Color</label>
              <input
                type="color"
                value={subtitleStyle.fontColor}
                onChange={(e) => setSubtitleStyle(prev => ({ ...prev, fontColor: e.target.value }))}
                className="w-full h-8 bg-dark-bg border border-dark-border rounded cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-xs text-dark-text-secondary mb-1">Background</label>
              <input
                type="color"
                value={subtitleStyle.backgroundColor}
                onChange={(e) => setSubtitleStyle(prev => ({ ...prev, backgroundColor: e.target.value }))}
                className="w-full h-8 bg-dark-bg border border-dark-border rounded cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-dark-text-secondary mb-1">Alignment</label>
            <div className="flex space-x-1">
              {[
                { value: 'left', icon: AlignLeft },
                { value: 'center', icon: AlignCenter },
                { value: 'right', icon: AlignRight }
              ].map(({ value, icon: Icon }) => (
                <Button
                  key={value}
                  variant={subtitleStyle.alignment === value ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setSubtitleStyle(prev => ({ ...prev, alignment: value }))}
                  className="flex-1"
                >
                  <Icon className="w-4 h-4" />
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtitle List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-2">
          {subtitles.map((subtitle) => {
            const isActive = currentTime >= subtitle.startTime && currentTime <= subtitle.endTime
            const isSelected = selectedSubtitle?.id === subtitle.id

            return (
              <div
                key={subtitle.id}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  isActive 
                    ? 'bg-accent bg-opacity-20 border-accent' 
                    : isSelected
                    ? 'bg-dark-border border-dark-border'
                    : 'bg-dark-bg border-dark-border hover:bg-dark-border'
                }`}
                onClick={() => setSelectedSubtitle(subtitle)}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs text-dark-text-secondary">
                    {Math.floor(subtitle.startTime / 60)}:{(subtitle.startTime % 60).toFixed(1).padStart(4, '0')} - 
                    {Math.floor(subtitle.endTime / 60)}:{(subtitle.endTime % 60).toFixed(1).padStart(4, '0')}
                  </span>
                  <div className="flex space-x-1">
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedSubtitle(subtitle)
                      }}
                    >
                      <Edit3 className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteSubtitle(subtitle.id)
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                
                {isSelected ? (
                  <textarea
                    value={subtitle.text}
                    onChange={(e) => updateSubtitle(subtitle.id, { text: e.target.value })}
                    className="w-full bg-dark-bg border border-dark-border rounded px-2 py-1 text-sm text-dark-text resize-none"
                    rows="2"
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <p className="text-sm text-dark-text">{subtitle.text}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Export Options */}
      <div className="p-4 border-t border-dark-border">
        <h4 className="font-medium text-dark-text mb-3">Export Subtitles</h4>
        <div className="space-y-2">
          <Button variant="outline" size="sm" className="w-full">
            Download SRT
          </Button>
          <Button variant="outline" size="sm" className="w-full">
            Download VTT
          </Button>
          <Button variant="primary" size="sm" className="w-full">
            Burn into Video
          </Button>
        </div>
      </div>
    </div>
  )
}