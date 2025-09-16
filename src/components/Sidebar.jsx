import React, { useState } from 'react'
import { 
  FolderOpen, 
  Plus, 
  Video, 
  Type, 
  Scissors, 
  Palette, 
  Volume2,
  Globe,
  ChevronDown,
  ChevronRight
} from 'lucide-react'
import Button from './ui/Button'

export default function Sidebar({ currentProject, setCurrentProject }) {
  const [expandedSections, setExpandedSections] = useState({
    projects: true,
    tools: true,
    effects: false
  })

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const tools = [
    { icon: Video, label: 'Video Upload', active: true },
    { icon: Type, label: 'Subtitles', active: false },
    { icon: Scissors, label: 'Smart Cuts', active: false },
    { icon: Palette, label: 'Color Correction', active: false },
    { icon: Volume2, label: 'Audio Enhancement', active: false },
    { icon: Globe, label: 'Translation', active: false },
  ]

  const projects = [
    { id: 1, name: 'Instagram Reel #1', duration: '0:30' },
    { id: 2, name: 'TikTok Video', duration: '0:15' },
    { id: 3, name: 'YouTube Short', duration: '0:45' },
  ]

  return (
    <div className="w-64 bg-dark-surface border-r border-dark-border flex flex-col overflow-hidden">
      {/* Projects Section */}
      <div className="p-4 border-b border-dark-border">
        <div 
          className="flex items-center justify-between cursor-pointer mb-3"
          onClick={() => toggleSection('projects')}
        >
          <h3 className="font-medium text-dark-text">Projects</h3>
          {expandedSections.projects ? 
            <ChevronDown className="w-4 h-4 text-dark-text-secondary" /> :
            <ChevronRight className="w-4 h-4 text-dark-text-secondary" />
          }
        </div>
        
        {expandedSections.projects && (
          <>
            <Button variant="outline" size="sm" className="w-full mb-3">
              <Plus className="w-4 h-4 mr-2" />
              New Project
            </Button>
            
            <div className="space-y-2">
              {projects.map((project) => (
                <div 
                  key={project.id}
                  className={`p-2 rounded-md cursor-pointer transition-colors ${
                    currentProject?.id === project.id 
                      ? 'bg-primary text-white' 
                      : 'hover:bg-dark-border text-dark-text-secondary'
                  }`}
                  onClick={() => setCurrentProject(project)}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{project.name}</span>
                    <span className="text-xs opacity-70">{project.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Tools Section */}
      <div className="p-4 border-b border-dark-border">
        <div 
          className="flex items-center justify-between cursor-pointer mb-3"
          onClick={() => toggleSection('tools')}
        >
          <h3 className="font-medium text-dark-text">AI Tools</h3>
          {expandedSections.tools ? 
            <ChevronDown className="w-4 h-4 text-dark-text-secondary" /> :
            <ChevronRight className="w-4 h-4 text-dark-text-secondary" />
          }
        </div>
        
        {expandedSections.tools && (
          <div className="space-y-2">
            {tools.map((tool, index) => {
              const Icon = tool.icon
              return (
                <div 
                  key={index}
                  className={`flex items-center p-2 rounded-md cursor-pointer transition-colors ${
                    tool.active 
                      ? 'bg-accent text-dark-bg' 
                      : 'hover:bg-dark-border text-dark-text-secondary'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-3" />
                  <span className="text-sm">{tool.label}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Media Library */}
      <div className="p-4 flex-1 overflow-hidden">
        <h3 className="font-medium text-dark-text mb-3">Media Library</h3>
        <div className="grid grid-cols-2 gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div 
              key={i}
              className="aspect-video bg-dark-border rounded-md flex items-center justify-center cursor-pointer hover:bg-dark-bg transition-colors"
            >
              <FolderOpen className="w-6 h-6 text-dark-text-secondary" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}