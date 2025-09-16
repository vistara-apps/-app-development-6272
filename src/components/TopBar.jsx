import React from 'react'
import { Save, Download, Share2, Users, Settings } from 'lucide-react'
import Button from './ui/Button'

export default function TopBar() {
  return (
    <div className="h-12 bg-dark-surface border-b border-dark-border flex items-center justify-between px-4">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-dark-bg font-bold text-sm">CC</span>
          </div>
          <span className="font-semibold text-lg">ClipCraft AI</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button variant="outline" size="sm">
          <Save className="w-4 h-4 mr-2" />
          Save
        </Button>
        <Button variant="outline" size="sm">
          <Users className="w-4 h-4 mr-2" />
          Collaborate
        </Button>
        <Button variant="outline" size="sm">
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </Button>
        <Button variant="primary" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
        <Button variant="outline" size="sm">
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}