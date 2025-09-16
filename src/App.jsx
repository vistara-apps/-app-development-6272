import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import VideoEditor from './components/VideoEditor'
import Timeline from './components/Timeline'
import TopBar from './components/TopBar'

function App() {
  const [currentProject, setCurrentProject] = useState(null)
  const [videoFile, setVideoFile] = useState(null)
  const [subtitles, setSubtitles] = useState([])
  const [isProcessing, setIsProcessing] = useState(false)

  return (
    <div className="h-screen bg-dark-bg text-dark-text flex flex-col overflow-hidden">
      <TopBar />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          currentProject={currentProject}
          setCurrentProject={setCurrentProject}
        />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <VideoEditor 
            videoFile={videoFile}
            setVideoFile={setVideoFile}
            subtitles={subtitles}
            setSubtitles={setSubtitles}
            isProcessing={isProcessing}
            setIsProcessing={setIsProcessing}
          />
          
          <Timeline 
            videoFile={videoFile}
            subtitles={subtitles}
            setSubtitles={setSubtitles}
          />
        </div>
      </div>
    </div>
  )
}

export default App