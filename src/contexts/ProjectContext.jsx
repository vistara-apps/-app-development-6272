import React, { createContext, useContext, useState } from 'react'

const ProjectContext = createContext()

export const useProject = () => {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider')
  }
  return context
}

export const ProjectProvider = ({ children }) => {
  const [currentProject, setCurrentProject] = useState(null)
  const [projects, setProjects] = useState([])
  const [subtitles, setSubtitles] = useState([])
  const [isProcessing, setIsProcessing] = useState(false)

  const createProject = (videoFile) => {
    const project = {
      id: Date.now().toString(),
      name: videoFile.name.replace(/\.[^/.]+$/, ""),
      videoFile,
      videoUrl: URL.createObjectURL(videoFile),
      createdAt: new Date(),
      transcriptionText: '',
      subtitleSettings: {
        fontSize: 24,
        fontColor: '#ffffff',
        backgroundColor: '#000000',
        position: 'bottom'
      }
    }
    setCurrentProject(project)
    setProjects(prev => [...prev, project])
    return project
  }

  const updateProject = (updates) => {
    if (currentProject) {
      const updatedProject = { ...currentProject, ...updates }
      setCurrentProject(updatedProject)
      setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p))
    }
  }

  const generateSubtitles = async () => {
    if (!currentProject) return

    setIsProcessing(true)
    
    // Simulate AI transcription with realistic timing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const mockSubtitles = [
      { id: 1, start: 0, end: 3, text: "Welcome to ClipCraft AI!" },
      { id: 2, start: 3, end: 6, text: "The easiest way to edit videos" },
      { id: 3, start: 6, end: 9, text: "with AI-powered tools." },
      { id: 4, start: 9, end: 12, text: "Let's create something amazing!" }
    ]
    
    setSubtitles(mockSubtitles)
    updateProject({ 
      transcriptionText: mockSubtitles.map(s => s.text).join(' '),
      hasSubtitles: true
    })
    setIsProcessing(false)
  }

  const exportVideo = async (preset) => {
    setIsProcessing(true)
    
    // Simulate video processing
    await new Promise(resolve => setTimeout(resolve, 5000))
    
    // Create a simple download link for demo
    const blob = new Blob(['Exported video would be here'], { type: 'video/mp4' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${currentProject.name}_${preset}.mp4`
    a.click()
    
    setIsProcessing(false)
  }

  const value = {
    currentProject,
    projects,
    subtitles,
    isProcessing,
    createProject,
    updateProject,
    generateSubtitles,
    exportVideo,
    setSubtitles
  }

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  )
}