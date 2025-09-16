import React, { useRef } from 'react'
import { Upload, Video } from 'lucide-react'
import { useProject } from '../contexts/ProjectContext'

export const VideoUploader = ({ variant = 'dragDrop' }) => {
  const fileInputRef = useRef(null)
  const { createProject } = useProject()

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('video/')) {
      createProject(file)
    } else {
      alert('Please select a valid video file')
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  if (variant === 'fileInput') {
    return (
      <div className="flex items-center space-x-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleFileInput}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="btn-primary flex items-center space-x-2"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Video</span>
        </button>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="border-2 border-dashed border-dark-border rounded-xl p-12 text-center hover:border-accent transition-colors cursor-pointer bg-dark-surface"
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleFileInput}
          className="hidden"
        />
        
        <div className="space-y-4">
          <div className="mx-auto w-16 h-16 bg-dark-surface-hover rounded-full flex items-center justify-center">
            <Video className="w-8 h-8 text-accent" />
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-dark-text mb-2">
              Upload your video
            </h3>
            <p className="text-dark-text-secondary mb-4">
              Drag and drop your video file here, or click to browse
            </p>
            <p className="text-sm text-dark-text-secondary">
              Supports MP4, MOV, AVI, and more • Max file size: 1GB
            </p>
          </div>
          
          <button className="btn-primary inline-flex items-center space-x-2">
            <Upload className="w-4 h-4" />
            <span>Choose File</span>
          </button>
        </div>
      </div>
    </div>
  )
}