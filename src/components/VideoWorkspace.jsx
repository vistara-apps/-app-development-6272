import React, { useState } from 'react'
import { VideoUploader } from './VideoUploader'
import { VideoPlayer } from './VideoPlayer'
import { SubtitleEditor } from './SubtitleEditor'
import { ExportSettings } from './ExportSettings'
import { SmartEditingPanel } from './SmartEditingPanel'
import { useProject } from '../contexts/ProjectContext'

export const VideoWorkspace = () => {
  const { currentProject } = useProject()
  const [activeTab, setActiveTab] = useState('subtitles')

  const tabs = [
    { id: 'subtitles', name: 'Subtitles', enabled: !!currentProject },
    { id: 'editing', name: 'Smart Edit', enabled: !!currentProject },
    { id: 'export', name: 'Export', enabled: !!currentProject }
  ]

  if (!currentProject) {
    return (
      <div className="h-full flex items-center justify-center">
        <VideoUploader />
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Video player section */}
      <div className="flex-1 min-h-0 p-6">
        <div className="h-full max-w-4xl mx-auto">
          <VideoPlayer />
        </div>
      </div>

      {/* Bottom panel with tabs */}
      <div className="h-80 bg-dark-surface border-t border-dark-border">
        {/* Tab navigation */}
        <div className="flex border-b border-dark-border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => tab.enabled && setActiveTab(tab.id)}
              className={`
                px-6 py-3 text-sm font-medium border-b-2 transition-colors
                ${!tab.enabled
                  ? 'text-dark-text-secondary cursor-not-allowed border-transparent'
                  : activeTab === tab.id
                  ? 'text-accent border-accent'
                  : 'text-dark-text hover:text-dark-text border-transparent hover:border-dark-border'
                }
              `}
              disabled={!tab.enabled}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="h-full p-6 overflow-auto">
          {activeTab === 'subtitles' && <SubtitleEditor />}
          {activeTab === 'editing' && <SmartEditingPanel />}
          {activeTab === 'export' && <ExportSettings />}
        </div>
      </div>
    </div>
  )
}