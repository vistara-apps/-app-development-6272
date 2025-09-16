import React, { useRef, useState, useEffect } from 'react'
import { Play, Pause, Volume2, Maximize, SkipBack, SkipForward } from 'lucide-react'
import { useProject } from '../contexts/ProjectContext'

export const VideoPlayer = () => {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const { currentProject, subtitles } = useProject()

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const updateTime = () => setCurrentTime(video.currentTime)
    const updateDuration = () => setDuration(video.duration)

    video.addEventListener('timeupdate', updateTime)
    video.addEventListener('loadedmetadata', updateDuration)

    return () => {
      video.removeEventListener('timeupdate', updateTime)
      video.removeEventListener('loadedmetadata', updateDuration)
    }
  }, [currentProject])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.pause()
    } else {
      video.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (e) => {
    const video = videoRef.current
    if (!video) return

    const rect = e.currentTarget.getBoundingClientRect()
    const pos = (e.clientX - rect.left) / rect.width
    video.currentTime = pos * duration
  }

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const getCurrentSubtitle = () => {
    return subtitles.find(sub => 
      currentTime >= sub.start && currentTime <= sub.end
    )
  }

  if (!currentProject) return null

  const currentSubtitle = getCurrentSubtitle()

  return (
    <div className="relative bg-black rounded-lg overflow-hidden h-full flex flex-col">
      {/* Video container */}
      <div className="relative flex-1 flex items-center justify-center">
        <video
          ref={videoRef}
          src={currentProject.videoUrl}
          className="max-w-full max-h-full object-contain"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
        
        {/* Subtitle overlay */}
        {currentSubtitle && (
          <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-black bg-opacity-75 rounded-md">
            <p className="text-white text-lg font-medium text-center">
              {currentSubtitle.text}
            </p>
          </div>
        )}

        {/* Play button overlay */}
        {!isPlaying && (
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 hover:bg-opacity-40 transition-all"
          >
            <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
              <Play className="w-8 h-8 text-black ml-1" />
            </div>
          </button>
        )}
      </div>

      {/* Controls */}
      <div className="bg-dark-surface p-4 space-y-3">
        {/* Progress bar */}
        <div className="space-y-2">
          <div
            className="w-full h-2 bg-dark-surface-hover rounded-full cursor-pointer"
            onClick={handleSeek}
          >
            <div
              className="h-full bg-accent rounded-full"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-sm text-dark-text-secondary">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Control buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                const video = videoRef.current
                if (video) video.currentTime = Math.max(0, video.currentTime - 10)
              }}
              className="p-2 text-dark-text hover:text-white transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            
            <button
              onClick={togglePlay}
              className="p-3 bg-accent rounded-full text-white hover:bg-opacity-90 transition-all"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-1" />
              )}
            </button>
            
            <button
              onClick={() => {
                const video = videoRef.current
                if (video) video.currentTime = Math.min(duration, video.currentTime + 10)
              }}
              className="p-2 text-dark-text hover:text-white transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Volume2 className="w-4 h-4 text-dark-text" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => {
                  const newVolume = parseFloat(e.target.value)
                  setVolume(newVolume)
                  if (videoRef.current) {
                    videoRef.current.volume = newVolume
                  }
                }}
                className="w-20"
              />
            </div>
            
            <button
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.requestFullscreen()
                }
              }}
              className="p-2 text-dark-text hover:text-white transition-colors"
            >
              <Maximize className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}