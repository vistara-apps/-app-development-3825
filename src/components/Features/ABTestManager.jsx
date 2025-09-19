import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'
import { Progress } from '../ui/Progress'
import { TestTube, Play, Pause, BarChart3, Trophy, TrendingUp } from 'lucide-react'

export function ABTestManager() {
  const [activeTest, setActiveTest] = useState(null)
  const [newTest, setNewTest] = useState({
    name: '',
    type: 'subject-line',
    variantA: '',
    variantB: '',
    audience: 1000,
    split: 50
  })

  // Mock A/B test data
  const tests = [
    {
      id: 1,
      name: 'Product Launch Subject Lines',
      type: 'subject-line',
      status: 'completed',
      startDate: '2024-01-15',
      endDate: '2024-01-22',
      audience: 5000,
      split: 50,
      variantA: {
        content: 'Introducing Our Revolutionary New Product',
        opens: 1247,
        clicks: 156,
        conversions: 23
      },
      variantB: {
        content: 'You\'ve Been Waiting for This...',
        opens: 1389,
        clicks: 187,
        conversions: 31
      },
      winner: 'B',
      confidence: 95.2
    },
    {
      id: 2,
      name: 'CTA Button Colors',
      type: 'button',
      status: 'running',
      startDate: '2024-01-20',
      endDate: '2024-01-27',
      audience: 3000,
      split: 50,
      variantA: {
        content: 'Blue Button (#3B82F6)',
        opens: 892,
        clicks: 89,
        conversions: 12
      },
      variantB: {
        content: 'Green Button (#10B981)',
        opens: 915,
        clicks: 102,
        conversions: 18
      },
      winner: null,
      confidence: 78.3
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success'
      case 'running': return 'text-warning'
      case 'draft': return 'text-muted'
      default: return 'text-muted'
    }
  }

  const getStatusBg = (status) => {
    switch (status) {
      case 'completed': return 'bg-success/10 border-success/20'
      case 'running': return 'bg-warning/10 border-warning/20'
      case 'draft': return 'bg-surface/50 border-border'
      default: return 'bg-surface/50 border-border'
    }
  }

  const calculateStats = (variant, totalAudience) => {
    const openRate = ((variant.opens / (totalAudience / 2)) * 100).toFixed(1)
    const clickRate = variant.opens > 0 ? ((variant.clicks / variant.opens) * 100).toFixed(1) : '0.0'
    const conversionRate = variant.clicks > 0 ? ((variant.conversions / variant.clicks) * 100).toFixed(1) : '0.0'
    
    return { openRate, clickRate, conversionRate }
  }

  const handleCreateTest = () => {
    if (newTest.name && newTest.variantA && newTest.variantB) {
      // Handle test creation logic here
      console.log('Creating test:', newTest)
      setNewTest({
        name: '',
        type: 'subject-line',
        variantA: '',
        variantB: '',
        audience: 1000,
        split: 50
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-10 h-10 bg-success/20 rounded-lg">
          <TestTube className="w-5 h-5 text-success" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-text">A/B Test Manager</h2>
          <p className="text-muted">Optimize your campaigns through data-driven testing</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create New Test */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TestTube className="w-5 h-5" />
              <span>Create New Test</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text">Test Name</label>
              <Input
                placeholder="e.g., Holiday Subject Lines"
                value={newTest.name}
                onChange={(e) => setNewTest(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text">Test Type</label>
              <select
                value={newTest.type}
                onChange={(e) => setNewTest(prev => ({ ...prev, type: e.target.value }))}
                className="w-full h-10 rounded-md border border-border bg-surface px-3 py-2 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option value="subject-line">Subject Line</option>
                <option value="content">Email Content</option>
                <option value="button">CTA Button</option>
                <option value="send-time">Send Time</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text">Variant A</label>
              <Textarea
                placeholder="Original version..."
                value={newTest.variantA}
                onChange={(e) => setNewTest(prev => ({ ...prev, variantA: e.target.value }))}
                className="min-h-[60px]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text">Variant B</label>
              <Textarea
                placeholder="Test version..."
                value={newTest.variantB}
                onChange={(e) => setNewTest(prev => ({ ...prev, variantB: e.target.value }))}
                className="min-h-[60px]"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium text-text">Audience Size</label>
                <Input
                  type="number"
                  value={newTest.audience}
                  onChange={(e) => setNewTest(prev => ({ ...prev, audience: parseInt(e.target.value) }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-text">Split %</label>
                <Input
                  type="number"
                  value={newTest.split}
                  onChange={(e) => setNewTest(prev => ({ ...prev, split: parseInt(e.target.value) }))}
                  min="10"
                  max="50"
                />
              </div>
            </div>
            
            <Button onClick={handleCreateTest} className="w-full">
              <Play className="w-4 h-4 mr-2" />
              Start A/B Test
            </Button>
          </CardContent>
        </Card>

        {/* Test Results */}
        <div className="lg:col-span-2 space-y-4">
          {tests.map((test) => (
            <Card key={test.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <span>{test.name}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusBg(test.status)}`}>
                        {test.status}
                      </span>
                    </CardTitle>
                    <p className="text-sm text-muted mt-1">
                      {test.startDate} - {test.endDate} | {test.audience.toLocaleString()} subscribers
                    </p>
                  </div>
                  {test.winner && (
                    <div className="text-center">
                      <Trophy className="w-6 h-6 text-warning mx-auto mb-1" />
                      <span className="text-xs text-warning font-medium">Winner: {test.winner}</span>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Variant A */}
                  <div className={`p-4 rounded-lg border ${test.winner === 'A' ? 'border-success bg-success/5' : 'border-border'}`}>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-text">Variant A (Control)</h4>
                      {test.winner === 'A' && <Trophy className="w-4 h-4 text-success" />}
                    </div>
                    
                    <p className="text-sm text-muted mb-4">{test.variantA.content}</p>
                    
                    {(() => {
                      const stats = calculateStats(test.variantA, test.audience)
                      return (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted">Opens:</span>
                            <span className="text-text">{test.variantA.opens} ({stats.openRate}%)</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted">Clicks:</span>
                            <span className="text-text">{test.variantA.clicks} ({stats.clickRate}%)</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted">Conversions:</span>
                            <span className="text-text">{test.variantA.conversions} ({stats.conversionRate}%)</span>
                          </div>
                        </div>
                      )
                    })()}
                  </div>

                  {/* Variant B */}
                  <div className={`p-4 rounded-lg border ${test.winner === 'B' ? 'border-success bg-success/5' : 'border-border'}`}>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-text">Variant B (Test)</h4>
                      {test.winner === 'B' && <Trophy className="w-4 h-4 text-success" />}
                    </div>
                    
                    <p className="text-sm text-muted mb-4">{test.variantB.content}</p>
                    
                    {(() => {
                      const stats = calculateStats(test.variantB, test.audience)
                      return (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted">Opens:</span>
                            <span className="text-text">{test.variantB.opens} ({stats.openRate}%)</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted">Clicks:</span>
                            <span className="text-text">{test.variantB.clicks} ({stats.clickRate}%)</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted">Conversions:</span>
                            <span className="text-text">{test.variantB.conversions} ({stats.conversionRate}%)</span>
                          </div>
                        </div>
                      )
                    })()}
                  </div>
                </div>

                {/* Test Progress and Confidence */}
                <div className="mt-6 pt-4 border-t border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-text">Statistical Confidence</span>
                    <span className={`text-sm font-semibold ${test.confidence >= 95 ? 'text-success' : 'text-warning'}`}>
                      {test.confidence}%
                    </span>
                  </div>
                  <Progress value={test.confidence} className="mb-3" />
                  
                  {test.status === 'running' && (
                    <div className="flex items-center justify-between text-sm text-muted">
                      <span>Test in progress...</span>
                      <Button size="sm" variant="outline">
                        <Pause className="w-4 h-4 mr-1" />
                        Stop Test
                      </Button>
                    </div>
                  )}
                  
                  {test.status === 'completed' && (
                    <div className="text-sm text-muted">
                      {test.confidence >= 95 ? (
                        <span className="text-success">✓ Test completed with statistical significance</span>
                      ) : (
                        <span className="text-warning">⚠ Test completed but lacks statistical significance</span>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Test Analytics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5" />
            <span>Testing Analytics</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg bg-surface/50">
              <div className="text-2xl font-bold text-success">12</div>
              <div className="text-sm text-muted">Tests Completed</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-surface/50">
              <div className="text-2xl font-bold text-warning">3</div>
              <div className="text-sm text-muted">Tests Running</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-surface/50">
              <div className="text-2xl font-bold text-accent">+23%</div>
              <div className="text-sm text-muted">Avg Improvement</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-surface/50">
              <div className="text-2xl font-bold text-primary">94%</div>
              <div className="text-sm text-muted">Avg Confidence</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}