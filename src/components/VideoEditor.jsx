import React, { useRef, useState } from 'react'
import { Upload, Play, Pause, Volume2, RotateCcw, Maximize } from 'lucide-react'
import VideoUploader from './VideoUploader'
import SubtitlePanel from './SubtitlePanel'
import Button from './ui/Button'

export default function VideoEditor({ 
  videoFile, 
  setVideoFile, 
  subtitles, 
  setSubtitles,
  isProcessing,
  setIsProcessing 
}) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [showSubtitles, setShowSubtitles] = useState(true)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration)
    }
  }

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (videoRef.current) {
      videoRef.current.volume = newVolume
    }
  }

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const getCurrentSubtitle = () => {
    return subtitles.find(sub => 
      currentTime >= sub.startTime && currentTime <= sub.endTime
    )
  }

  const generateSubtitles = async () => {
    setIsProcessing(true)
    
    // Simulate AI transcription process
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Mock subtitle data
    const mockSubtitles = [
      { id: 1, text: "Welcome to ClipCraft AI", startTime: 0, endTime: 2.5 },
      { id: 2, text: "Your AI-powered video editing solution", startTime: 2.5, endTime: 5 },
      { id: 3, text: "Generate subtitles automatically", startTime: 5, endTime: 7.5 },
      { id: 4, text: "Edit videos with smart cuts", startTime: 7.5, endTime: 10 },
      { id: 5, text: "Export for social media platforms", startTime: 10, endTime: 12.5 }
    ]
    
    setSubtitles(mockSubtitles)
    setIsProcessing(false)
  }

  if (!videoFile) {
    return (
      <div className="flex-1 flex items-center justify-center bg-dark-bg">
        <VideoUploader onVideoUpload={setVideoFile} />
      </div>
    )
  }

  return (
    <div className="flex-1 flex bg-dark-bg overflow-hidden">
      {/* Video Preview Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        <div className="relative max-w-4xl w-full">
          <div className="aspect-video bg-black rounded-lg overflow-hidden relative">
            <video
              ref={videoRef}
              src={URL.createObjectURL(videoFile)}
              className="w-full h-full object-contain"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
            
            {/* Subtitle Overlay */}
            {showSubtitles && getCurrentSubtitle() && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-80 text-white px-4 py-2 rounded-lg text-center max-w-md">
                <span className="text-lg font-medium">
                  {getCurrentSubtitle().text}
                </span>
              </div>
            )}
          </div>
          
          {/* Video Controls */}
          <div className="mt-4 bg-dark-surface rounded-lg p-4">
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={togglePlay}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
              
              <div className="flex-1 flex items-center space-x-2">
                <span className="text-sm text-dark-text-secondary min-w-12">
                  {formatTime(currentTime)}
                </span>
                
                <div className="flex-1 h-2 bg-dark-border rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-accent transition-all duration-150"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
                
                <span className="text-sm text-dark-text-secondary min-w-12">
                  {formatTime(duration)}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Volume2 className="w-4 h-4 text-dark-text-secondary" />
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-20"
                />
              </div>
              
              <Button variant="outline" size="sm">
                <Maximize className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          {/* AI Tools */}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button 
              variant={subtitles.length > 0 ? "secondary" : "primary"}
              onClick={generateSubtitles}
              disabled={isProcessing}
            >
              {isProcessing ? "Generating..." : "Generate Subtitles"}
            </Button>
            <Button variant="outline">Smart Cuts</Button>
            <Button variant="outline">Noise Reduction</Button>
            <Button variant="outline">Color Correction</Button>
          </div>
        </div>
      </div>
      
      {/* Right Panel - Subtitle Editor */}
      {subtitles.length > 0 && (
        <SubtitlePanel 
          subtitles={subtitles}
          setSubtitles={setSubtitles}
          currentTime={currentTime}
          showSubtitles={showSubtitles}
          setShowSubtitles={setShowSubtitles}
        />
      )}
    </div>
  )
}