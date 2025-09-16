import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { VideoWorkspace } from './components/VideoWorkspace'
import { AuthProvider } from './contexts/AuthContext'
import { ProjectProvider } from './contexts/ProjectContext'

function App() {
  return (
    <AuthProvider>
      <ProjectProvider>
        <div className="min-h-screen bg-dark-bg">
          <AppShell>
            <VideoWorkspace />
          </AppShell>
        </div>
      </ProjectProvider>
    </AuthProvider>
  )
}

export default App