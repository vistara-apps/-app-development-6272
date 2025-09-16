import React, { useState } from 'react'
import { 
  Scissors, 
  Volume, 
  Palette, 
  Wand2,
  Play,
  RotateCcw,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import { useProject } from '../contexts/ProjectContext'

export const SmartEditingPanel = () => {
  const { currentProject, isProcessing } = useProject()
  const [suggestions, setSuggestions] = useState([])
  const [appliedEdits, setAppliedEdits] = useState([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const analyzingSteps = [
    'Analyzing audio track...',
    'Detecting silences and pauses...',
    'Identifying filler words...',
    'Checking audio quality...',
    'Analyzing color balance...',
    'Generating smart suggestions...'
  ]

  const [currentStep, setCurrentStep] = useState(0)

  const handleAnalyzeVideo = async () => {
    setIsAnalyzing(true)
    setSuggestions([])
    
    // Simulate AI analysis with step-by-step progress
    for (let i = 0; i < analyzingSteps.length; i++) {
      setCurrentStep(i)
      await new Promise(resolve => setTimeout(resolve, 1000))
    }
    
    // Generate mock suggestions
    const mockSuggestions = [
      {
        id: 1,
        type: 'silence',
        title: 'Remove long silence',
        description: 'Remove 3.2s silence at 15:23',
        timestamp: 15.23,
        duration: 3.2,
        confidence: 0.95,
        timesSaved: '3.2s'
      },
      {
        id: 2,
        type: 'filler',
        title: 'Remove filler words',
        description: 'Remove "umm" and "uh" (4 instances)',
        timestamp: 8.5,
        duration: 1.8,
        confidence: 0.88,
        timesSaved: '1.8s'
      },
      {
        id: 3,
        type: 'noise',
        title: 'Reduce background noise',
        description: 'Apply noise reduction throughout video',
        timestamp: 0,
        duration: 45,
        confidence: 0.92,
        improvement: 'Audio Quality +25%'
      },
      {
        id: 4,
        type: 'color',
        title: 'Auto color correction',
        description: 'Enhance brightness and contrast',
        timestamp: 0,
        duration: 45,
        confidence: 0.85,
        improvement: 'Visual Quality +18%'
      }
    ]
    
    setSuggestions(mockSuggestions)
    setIsAnalyzing(false)
  }

  const handleApplySuggestion = async (suggestionId) => {
    const suggestion = suggestions.find(s => s.id === suggestionId)
    if (!suggestion) return

    // Simulate applying the edit
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setAppliedEdits(prev => [...prev, suggestionId])
  }

  const handlePreviewSuggestion = (suggestion) => {
    // In a real implementation, this would preview the edit
    console.log('Previewing suggestion:', suggestion)
  }

  const getIconForType = (type) => {
    switch (type) {
      case 'silence':
        return Scissors
      case 'filler':
        return Volume
      case 'noise':
        return Volume
      case 'color':
        return Palette
      default:
        return Wand2
    }
  }

  const getColorForType = (type) => {
    switch (type) {
      case 'silence':
        return 'text-blue-400'
      case 'filler':
        return 'text-purple-400'
      case 'noise':
        return 'text-green-400'
      case 'color':
        return 'text-orange-400'
      default:
        return 'text-accent'
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!currentProject) return null

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-dark-text">
          Smart Editing
        </h3>
        
        <button
          onClick={handleAnalyzeVideo}
          disabled={isAnalyzing || isProcessing}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50"
        >
          <Wand2 className="w-4 h-4" />
          <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Video'}</span>
        </button>
      </div>

      {/* Analysis Progress */}
      {isAnalyzing && (
        <div className="card bg-dark-surface-hover">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h4 className="text-md font-medium text-dark-text mb-2">
              Analyzing your video with AI
            </h4>
            <p className="text-dark-text-secondary mb-4">
              {analyzingSteps[currentStep]}
            </p>
            <div className="w-full bg-dark-surface rounded-full h-2">
              <div 
                className="bg-accent h-2 rounded-full transition-all duration-1000"
                style={{ width: `${((currentStep + 1) / analyzingSteps.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Suggestions */}
      <div className="flex-1 overflow-auto">
        {suggestions.length === 0 && !isAnalyzing ? (
          <div className="text-center py-12">
            <Wand2 className="w-12 h-12 text-dark-text-secondary mx-auto mb-4" />
            <h4 className="text-lg font-medium text-dark-text mb-2">
              Ready for smart editing
            </h4>
            <p className="text-dark-text-secondary mb-4">
              Analyze your video to get AI-powered editing suggestions
            </p>
            <button
              onClick={handleAnalyzeVideo}
              className="btn-primary"
            >
              Analyze Video
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {suggestions.map((suggestion) => {
              const Icon = getIconForType(suggestion.type)
              const isApplied = appliedEdits.includes(suggestion.id)
              
              return (
                <div
                  key={suggestion.id}
                  className={`
                    bg-dark-surface-hover rounded-lg p-4 border transition-all
                    ${isApplied 
                      ? 'border-green-500 bg-green-500 bg-opacity-10' 
                      : 'border-dark-border hover:border-accent'
                    }
                  `}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-md bg-dark-surface ${getColorForType(suggestion.type)}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-dark-text">
                            {suggestion.title}
                          </h4>
                          {isApplied && (
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          )}
                        </div>
                        
                        <p className="text-sm text-dark-text-secondary mb-2">
                          {suggestion.description}
                        </p>
                        
                        <div className="flex items-center space-x-4 text-xs text-dark-text-secondary">
                          <span>At {formatTime(suggestion.timestamp)}</span>
                          <span>•</span>
                          <span>Confidence: {Math.round(suggestion.confidence * 100)}%</span>
                          {suggestion.timesSaved && (
                            <>
                              <span>•</span>
                              <span className="text-accent">Saves {suggestion.timesSaved}</span>
                            </>
                          )}
                          {suggestion.improvement && (
                            <>
                              <span>•</span>
                              <span className="text-accent">{suggestion.improvement}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {suggestion.confidence < 0.9 && (
                        <AlertTriangle className="w-4 h-4 text-yellow-400" />
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handlePreviewSuggestion(suggestion)}
                      className="btn-outline text-sm px-3 py-1.5 flex items-center space-x-1"
                    >
                      <Play className="w-3 h-3" />
                      <span>Preview</span>
                    </button>
                    
                    {isApplied ? (
                      <button
                        disabled
                        className="bg-green-500 text-white px-3 py-1.5 rounded-md text-sm font-medium flex items-center space-x-1"
                      >
                        <CheckCircle className="w-3 h-3" />
                        <span>Applied</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleApplySuggestion(suggestion.id)}
                        className="btn-primary text-sm px-3 py-1.5"
                      >
                        Apply
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
            
            {appliedEdits.length > 0 && (
              <div className="text-center pt-4 border-t border-dark-border">
                <p className="text-sm text-dark-text-secondary mb-3">
                  Applied {appliedEdits.length} of {suggestions.length} suggestions
                </p>
                <button
                  onClick={() => setAppliedEdits([])}
                  className="btn-outline text-sm flex items-center space-x-1 mx-auto"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset All Edits</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}