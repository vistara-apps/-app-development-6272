import React, { useCallback } from 'react'
import { Upload, Video, AlertCircle } from 'lucide-react'

export default function VideoUploader({ onVideoUpload }) {
  const handleDrop = useCallback((e) => {
    e.preventDefault()
    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      if (file.type.startsWith('video/')) {
        onVideoUpload(file)
      }
    }
  }, [onVideoUpload])

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
  }, [])

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    if (file && file.type.startsWith('video/')) {
      onVideoUpload(file)
    }
  }

  return (
    <div className="max-w-2xl w-full mx-auto">
      <div 
        className="border-2 border-dashed border-dark-border rounded-xl p-12 text-center hover:border-accent transition-colors cursor-pointer bg-dark-surface"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => document.getElementById('video-input').click()}
      >
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center">
            <Video className="w-8 h-8 text-accent" />
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-dark-text mb-2">
              Upload your video
            </h3>
            <p className="text-dark-text-secondary mb-4">
              Drag and drop your video file here, or click to browse
            </p>
            
            <div className="flex items-center justify-center space-x-4 text-sm text-dark-text-secondary">
              <span>Supports: MP4, MOV, AVI, MKV</span>
              <span>•</span>
              <span>Max size: 500MB</span>
            </div>
          </div>
          
          <button className="bg-accent text-dark-bg px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors flex items-center space-x-2">
            <Upload className="w-5 h-5" />
            <span>Choose File</span>
          </button>
        </div>
      </div>
      
      <input
        id="video-input"
        type="file"
        accept="video/*"
        className="hidden"
        onChange={handleFileInput}
      />
      
      <div className="mt-6 bg-dark-surface rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
          <div>
            <h4 className="font-medium text-dark-text mb-1">
              AI Processing Notice
            </h4>
            <p className="text-sm text-dark-text-secondary">
              Your video will be processed using our AI technology to generate subtitles, 
              identify optimal cuts, and enhance audio quality. Processing time depends on video length.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}