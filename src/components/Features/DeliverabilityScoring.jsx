import React, { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Progress } from '../ui/Progress'
import { Shield, AlertTriangle, CheckCircle, XCircle, Mail, Server, Globe } from 'lucide-react'

export function DeliverabilityScoring() {
  const [isScanning, setIsScanning] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [deliverabilityScore, setDeliverabilityScore] = useState(null)
  const [scanResults, setScanResults] = useState(null)

  const mockScanResults = {
    overallScore: 87,
    factors: {
      domainReputation: { score: 92, status: 'excellent', message: 'Your domain has an excellent reputation' },
      spfRecord: { score: 100, status: 'pass', message: 'SPF record is properly configured' },
      dkimSignature: { score: 95, status: 'pass', message: 'DKIM signature is valid and strong' },
      dmarcPolicy: { score: 85, status: 'warning', message: 'DMARC policy could be strengthened' },
      contentAnalysis: { score: 78, status: 'warning', message: 'Some spam trigger words detected' },
      listQuality: { score: 88, status: 'good', message: 'List hygiene is good with low bounce rate' },
      sendingFrequency: { score: 82, status: 'good', message: 'Sending frequency is within optimal range' },
      engagement: { score: 91, status: 'excellent', message: 'High engagement rates boost reputation' }
    },
    recommendations: [
      {
        priority: 'high',
        title: 'Strengthen DMARC Policy',
        description: 'Update your DMARC policy to "reject" for better email authentication',
        impact: 'High'
      },
      {
        priority: 'medium',
        title: 'Review Content for Spam Triggers',
        description: 'Remove or replace words like "free", "urgent", and excessive punctuation',
        impact: 'Medium'
      },
      {
        priority: 'low',
        title: 'Optimize Sending Schedule',
        description: 'Fine-tune sending times based on subscriber timezone data',
        impact: 'Low'
      }
    ]
  }

  const handleScan = async () => {
    setIsScanning(true)
    setScanProgress(0)
    
    // Simulate scanning process
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsScanning(false)
          setScanResults(mockScanResults)
          setDeliverabilityScore(mockScanResults.overallScore)
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success'
    if (score >= 70) return 'text-warning'
    return 'text-danger'
  }

  const getScoreBg = (score) => {
    if (score >= 90) return 'bg-success'
    if (score >= 70) return 'bg-warning'
    return 'bg-danger'
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'excellent':
      case 'pass':
      case 'good':
        return <CheckCircle className="w-5 h-5 text-success" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-warning" />
      case 'fail':
        return <XCircle className="w-5 h-5 text-danger" />
      default:
        return <AlertTriangle className="w-5 h-5 text-muted" />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-danger bg-danger/10'
      case 'medium': return 'border-warning bg-warning/10'
      case 'low': return 'border-accent bg-accent/10'
      default: return 'border-border bg-surface/50'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-10 h-10 bg-success/20 rounded-lg">
          <Shield className="w-5 h-5 text-success" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-text">Deliverability Scoring</h2>
          <p className="text-muted">Analyze and optimize your email deliverability</p>
        </div>
      </div>

      {/* Scan Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mail className="w-5 h-5" />
            <span>Email Configuration Scanner</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!isScanning && !scanResults && (
            <div className="text-center py-8">
              <Shield className="w-16 h-16 mx-auto mb-4 text-muted/50" />
              <h3 className="text-lg font-medium text-text mb-2">Ready to Scan</h3>
              <p className="text-muted mb-6">
                Check your domain configuration, content quality, and sending reputation
              </p>
              <Button onClick={handleScan} size="lg">
                <Shield className="w-4 h-4 mr-2" />
                Start Deliverability Scan
              </Button>
            </div>
          )}

          {isScanning && (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary animate-pulse" />
              </div>
              <h3 className="text-lg font-medium text-text mb-4">Scanning Configuration...</h3>
              <div className="max-w-md mx-auto">
                <Progress value={scanProgress} className="mb-2" />
                <p className="text-sm text-muted">{scanProgress}% Complete</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      {scanResults && (
        <>
          {/* Overall Score */}
          <Card>
            <CardHeader>
              <CardTitle>Overall Deliverability Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-8">
                <div className="text-center">
                  <div className={`text-6xl font-bold mb-2 ${getScoreColor(deliverabilityScore)}`}>
                    {deliverabilityScore}
                  </div>
                  <div className="text-lg text-muted mb-4">Deliverability Score</div>
                  <div className="w-32 h-4 bg-surface rounded-full overflow-hidden mx-auto">
                    <div
                      className={`h-full ${getScoreBg(deliverabilityScore)} transition-all`}
                      style={{ width: `${deliverabilityScore}%` }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Factors */}
          <Card>
            <CardHeader>
              <CardTitle>Detailed Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(scanResults.factors).map(([key, factor]) => (
                  <div key={key} className="flex items-center space-x-3 p-4 rounded-lg bg-surface/50">
                    {getStatusIcon(factor.status)}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-text capitalize">
                          {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        </h4>
                        <span className={`text-sm font-semibold ${getScoreColor(factor.score)}`}>
                          {factor.score}
                        </span>
                      </div>
                      <p className="text-sm text-muted">{factor.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Improvement Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scanResults.recommendations.map((rec, index) => (
                  <div key={index} className={`p-4 rounded-lg border ${getPriorityColor(rec.priority)}`}>
                    <div className="flex items-start space-x-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        rec.priority === 'high' ? 'bg-danger' : 
                        rec.priority === 'medium' ? 'bg-warning' : 'bg-accent'
                      }`} />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-text">{rec.title}</h4>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            rec.priority === 'high' ? 'bg-danger/20 text-danger' :
                            rec.priority === 'medium' ? 'bg-warning/20 text-warning' :
                            'bg-accent/20 text-accent'
                          }`}>
                            {rec.impact} Impact
                          </span>
                        </div>
                        <p className="text-sm text-muted">{rec.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-auto p-4 flex-col">
                  <Server className="w-6 h-6 mb-2" />
                  <span className="font-medium">Configure DNS</span>
                  <span className="text-xs text-muted">Setup SPF, DKIM, DMARC</span>
                </Button>
                
                <Button variant="outline" className="h-auto p-4 flex-col">
                  <Globe className="w-6 h-6 mb-2" />
                  <span className="font-medium">Domain Warmup</span>
                  <span className="text-xs text-muted">Gradually increase volume</span>
                </Button>
                
                <Button variant="outline" className="h-auto p-4 flex-col">
                  <Mail className="w-6 h-6 mb-2" />
                  <span className="font-medium">List Hygiene</span>
                  <span className="text-xs text-muted">Clean inactive subscribers</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}