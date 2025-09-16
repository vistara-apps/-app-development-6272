import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, SkipBack, SkipForward, Scissors, Volume2 } from 'lucide-react'
import Button from './ui/Button'

export default function Timeline({ videoFile, subtitles, setSubtitles }) {
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [zoom, setZoom] = useState(1)
  const timelineRef = useRef(null)

  // Mock duration for demo purposes
  useEffect(() => {
    if (videoFile) {
      setDuration(15) // 15 seconds demo video
    }
  }, [videoFile])

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    const centiseconds = Math.floor((time % 1) * 100)
    return `${minutes}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`
  }

  const handleTimelineClick = (e) => {
    if (timelineRef.current) {
      const rect = timelineRef.current.getBoundingClientRect()
      const clickX = e.clientX - rect.left
      const percentage = clickX / rect.width
      const newTime = percentage * duration
      setCurrentTime(Math.max(0, Math.min(duration, newTime)))
    }
  }

  const renderTimeMarkers = () => {
    const markers = []
    const interval = zoom > 2 ? 0.5 : zoom > 1 ? 1 : 2
    
    for (let i = 0; i <= duration; i += interval) {
      const position = (i / duration) * 100
      markers.push(
        <div
          key={i}
          className="absolute top-0 h-full flex flex-col justify-between"
          style={{ left: `${position}%` }}
        >
          <div className="w-px bg-dark-border h-2" />
          <span className="text-xs text-dark-text-secondary mt-1 transform -translate-x-1/2">
            {formatTime(i)}
          </span>
        </div>
      )
    }
    return markers
  }

  const renderSubtitleTracks = () => {
    return subtitles.map((subtitle) => {
      const startPercent = (subtitle.startTime / duration) * 100
      const widthPercent = ((subtitle.endTime - subtitle.startTime) / duration) * 100
      
      return (
        <div
          key={subtitle.id}
          className="absolute h-6 subtitle-track rounded cursor-pointer border border-accent border-opacity-50"
          style={{
            left: `${startPercent}%`,
            width: `${widthPercent}%`,
            top: '40px'
          }}
          title={subtitle.text}
        >
          <div className="px-2 py-1 text-xs text-white truncate">
            {subtitle.text}
          </div>
        </div>
      )
    })
  }

  if (!videoFile) {
    return (
      <div className="h-48 bg-dark-surface border-t border-dark-border flex items-center justify-center">
        <p className="text-dark-text-secondary">Upload a video to see the timeline</p>
      </div>
    )
  }

  return (
    <div className="h-48 bg-dark-surface border-t border-dark-border flex flex-col">
      {/* Timeline Controls */}
      <div className="h-12 px-4 flex items-center justify-between border-b border-dark-border">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <SkipBack className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <Button variant="outline" size="sm">
            <SkipForward className="w-4 h-4" />
          </Button>
          
          <div className="ml-4 text-sm text-dark-text-secondary">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-dark-text-secondary">Zoom:</span>
            <input
              type="range"
              min="0.5"
              max="4"
              step="0.1"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="w-20"
            />
            <span className="text-sm text-dark-text-secondary">{zoom.toFixed(1)}x</span>
          </div>
          
          <Button variant="outline" size="sm">
            <Scissors className="w-4 h-4 mr-2" />
            Split
          </Button>
        </div>
      </div>

      {/* Timeline Tracks */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-x-auto overflow-y-hidden">
          <div 
            className="relative h-full video-timeline"
            style={{ width: `${zoom * 100}%`, minWidth: '100%' }}
          >
            {/* Time Markers */}
            <div className="relative h-8 border-b border-dark-border">
              {renderTimeMarkers()}
            </div>

            {/* Video Track */}
            <div className="relative h-12 border-b border-dark-border">
              <div className="absolute inset-0 bg-blue-500 bg-opacity-30 flex items-center px-4">
                <Volume2 className="w-4 h-4 text-blue-400 mr-2" />
                <span className="text-sm text-blue-400">Video Track</span>
              </div>
            </div>

            {/* Subtitle Track */}
            <div className="relative h-12 border-b border-dark-border">
              <div className="absolute inset-0 flex items-center px-4">
                <span className="text-sm text-accent mr-4">Subtitles</span>
              </div>
              {renderSubtitleTracks()}
            </div>

            {/* Audio Track */}
            <div className="relative h-12 border-b border-dark-border">
              <div className="absolute inset-0 bg-green-500 bg-opacity-30 flex items-center px-4">
                <Volume2 className="w-4 h-4 text-green-400 mr-2" />
                <span className="text-sm text-green-400">Audio Track</span>
              </div>
            </div>

            {/* Playhead */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10 pointer-events-none"
              style={{ left: `${(currentTime / duration) * 100}%` }}
            >
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full -mt-2" />
            </div>

            {/* Click handler overlay */}
            <div
              ref={timelineRef}
              className="absolute inset-0 cursor-pointer"
              onClick={handleTimelineClick}
            />
          </div>
        </div>
      </div>
    </div>
  )
}