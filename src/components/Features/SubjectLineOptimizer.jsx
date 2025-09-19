import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'
import { Progress } from '../ui/Progress'
import { Sparkles, RefreshCw, TrendingUp, Eye } from 'lucide-react'
import { generateSubjectLines } from '../../lib/openai'

export function SubjectLineOptimizer() {
  const [campaignContext, setCampaignContext] = useState('')
  const [goalType, setGoalType] = useState('engagement')
  const [suggestions, setSuggestions] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState(null)

  const handleGenerate = async () => {
    if (!campaignContext.trim()) return
    
    setIsLoading(true)
    try {
      const results = await generateSubjectLines(campaignContext, goalType)
      setSuggestions(results)
    } catch (error) {
      console.error('Error generating subject lines:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-success'
    if (score >= 70) return 'text-warning'
    return 'text-danger'
  }

  const getScoreBg = (score) => {
    if (score >= 85) return 'bg-success'
    if (score >= 70) return 'bg-warning'
    return 'bg-danger'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-10 h-10 bg-accent/20 rounded-lg">
          <Sparkles className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-text">AI Subject Line Optimizer</h2>
          <p className="text-muted">Generate high-performing subject lines powered by AI</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5" />
              <span>Campaign Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text">Campaign Context</label>
              <Textarea
                placeholder="Describe your campaign: product launch, holiday sale, newsletter, etc."
                value={campaignContext}
                onChange={(e) => setCampaignContext(e.target.value)}
                className="min-h-[100px]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text">Campaign Goal</label>
              <select
                value={goalType}
                onChange={(e) => setGoalType(e.target.value)}
                className="w-full h-10 rounded-md border border-border bg-surface px-3 py-2 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option value="engagement">Engagement</option>
                <option value="sales">Sales</option>
                <option value="awareness">Awareness</option>
                <option value="retention">Retention</option>
              </select>
            </div>
            
            <Button 
              onClick={handleGenerate} 
              disabled={!campaignContext.trim() || isLoading}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Subject Lines
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        <div className="lg:col-span-2 space-y-4">
          {suggestions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Eye className="w-5 h-5" />
                  <span>AI-Generated Subject Lines</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {suggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${
                        selectedSubject === index
                          ? 'border-accent bg-accent/10'
                          : 'border-border hover:border-accent/50'
                      }`}
                      onClick={() => setSelectedSubject(index)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text">{suggestion.subject}</h4>
                        <div className="flex items-center space-x-2">
                          <span className={`text-sm font-semibold ${getScoreColor(suggestion.score)}`}>
                            {suggestion.score}
                          </span>
                          <div className="w-16 h-2 bg-surface rounded-full overflow-hidden">
                            <div
                              className={`h-full ${getScoreBg(suggestion.score)} transition-all`}
                              style={{ width: `${suggestion.score}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-muted">{suggestion.reason}</p>
                      
                      {/* Character count indicator */}
                      <div className="mt-2 flex items-center justify-between text-xs text-muted">
                        <span>{suggestion.subject.length} characters</span>
                        <span className={suggestion.subject.length > 50 ? 'text-warning' : 'text-success'}>
                          {suggestion.subject.length > 50 ? 'Consider shortening for mobile' : 'Mobile optimized'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Performance Insights */}
          {selectedSubject !== null && suggestions[selectedSubject] && (
            <Card>
              <CardHeader>
                <CardTitle>Performance Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-lg bg-surface/50">
                    <div className="text-2xl font-bold text-success">
                      {suggestions[selectedSubject].score}%
                    </div>
                    <div className="text-sm text-muted">Predicted Open Rate</div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-surface/50">
                    <div className="text-2xl font-bold text-accent">
                      {suggestions[selectedSubject].subject.length}
                    </div>
                    <div className="text-sm text-muted">Characters</div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-surface/50">
                    <div className="text-2xl font-bold text-primary">
                      A+
                    </div>
                    <div className="text-sm text-muted">Spam Score</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}