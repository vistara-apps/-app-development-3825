import React from 'react'
import { Zap, Menu, Settings, User } from 'lucide-react'
import { Button } from '../ui/Button'

export function Header() {
  return (
    <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 bg-accent rounded-lg">
              <Zap className="w-5 h-5 text-bg" />
            </div>
            <span className="text-xl font-bold text-text">SparkFlow AI</span>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#dashboard" className="text-text hover:text-accent transition-colors">Dashboard</a>
            <a href="#campaigns" className="text-text hover:text-accent transition-colors">Campaigns</a>
            <a href="#analytics" className="text-text hover:text-accent transition-colors">Analytics</a>
            <a href="#team" className="text-text hover:text-accent transition-colors">Team</a>
          </nav>
          
          {/* Actions */}
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button variant="primary" size="sm">
              <User className="w-4 h-4 mr-2" />
              Account
            </Button>
            <Button variant="outline" size="sm" className="md:hidden">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}