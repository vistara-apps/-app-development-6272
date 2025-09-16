import React, { useState } from 'react'
import { 
  Video, 
  Upload, 
  Settings, 
  Users, 
  Download,
  Menu,
  X,
  Crown,
  User
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export const AppShell = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()

  const navigation = [
    { name: 'Projects', icon: Video, current: true },
    { name: 'Upload', icon: Upload, current: false },
    { name: 'Collaborate', icon: Users, current: false },
    { name: 'Export', icon: Download, current: false },
    { name: 'Settings', icon: Settings, current: false },
  ]

  return (
    <div className="flex h-screen bg-dark-bg">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-dark-surface transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 border-b border-dark-border">
            <div className="flex items-center space-x-2">
              <Video className="w-8 h-8 text-accent" />
              <span className="text-xl font-bold text-dark-text">ClipCraft AI</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-dark-text hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href="#"
                className={`
                  flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors
                  ${item.current
                    ? 'bg-primary text-white'
                    : 'text-dark-text-secondary hover:bg-dark-surface-hover hover:text-dark-text'
                  }
                `}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </a>
            ))}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-dark-border">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-dark-text truncate">
                  {user?.email}
                </p>
                <div className="flex items-center space-x-1">
                  <Crown className="w-3 h-3 text-accent" />
                  <p className="text-xs text-dark-text-secondary capitalize">
                    {user?.subscriptionTier} Plan
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full text-left text-sm text-dark-text-secondary hover:text-dark-text"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-dark-surface border-b border-dark-border px-4 py-3 flex items-center justify-between lg:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-dark-text hover:text-white"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center space-x-4">
            <h1 className="text-lg font-semibold text-dark-text hidden sm:block">
              Video Editor
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button className="btn-primary text-sm px-3 py-1.5">
              Upgrade
            </button>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}