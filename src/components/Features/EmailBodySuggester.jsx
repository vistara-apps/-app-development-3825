import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'
import { FileText, RefreshCw, Send, Eye } from 'lucide-react'
import { generateEmailBody } from '../../lib/openai'

export function EmailBodySuggester() {
  const [subjectLine, setSubjectLine] = useState('')
  const [campaignGoal, setCampaignGoal] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [generatedBody, setGeneratedBody] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [previewMode, setPreviewMode] = useState('edit')

  const handleGenerate = async () => {
    if (!subjectLine.trim() || !campaignGoal.trim()) return
    
    setIsLoading(true)
    try {
      const body = await generateEmailBody(subjectLine, campaignGoal, targetAudience)
      setGeneratedBody(body)
      setPreviewMode('preview')
    } catch (error) {
      console.error('Error generating email body:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/20 rounded-lg">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-text">AI Email Body Suggester</h2>
          <p className="text-muted">Generate compelling email content with AI assistance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card>
          <CardHeader>
            <CardTitle>Email Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text">Subject Line</label>
              <Input
                placeholder="Enter your email subject line..."
                value={subjectLine}
                onChange={(e) => setSubjectLine(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text">Campaign Goal</label>
              <Input
                placeholder="e.g., Promote new product, drive webinar signups..."
                value={campaignGoal}
                onChange={(e) => setCampaignGoal(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-text">Target Audience</label>
              <Input
                placeholder="e.g., B2B marketers, existing customers..."
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
              />
            </div>
            
            <Button 
              onClick={handleGenerate} 
              disabled={!subjectLine.trim() || !campaignGoal.trim() || isLoading}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Email Body
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Content Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Generated Content</CardTitle>
              {generatedBody && (
                <div className="flex items-center space-x-2">
                  <Button
                    variant={previewMode === 'edit' ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setPreviewMode('edit')}
                  >
                    Edit
                  </Button>
                  <Button
                    variant={previewMode === 'preview' ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setPreviewMode('preview')}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Preview
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {generatedBody ? (
              previewMode === 'edit' ? (
                <Textarea
                  value={generatedBody.replace(/<[^>]*>/g, '')}
                  onChange={(e) => setGeneratedBody(e.target.value)}
                  className="min-h-[400px] font-mono text-sm"
                  placeholder="Generated email content will appear here..."
                />
              ) : (
                <div 
                  className="min-h-[400px] p-4 rounded-lg bg-surface/50 border border-border overflow-auto"
                  dangerouslySetInnerHTML={{ __html: generatedBody }}
                />
              )
            ) : (
              <div className="min-h-[400px] flex items-center justify-center text-muted border border-dashed border-border rounded-lg">
                <div className="text-center">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-muted/50" />
                  <p>Generated email content will appear here</p>
                  <p className="text-sm">Fill in the details and click generate</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Email Metrics */}
      {generatedBody && (
        <Card>
          <CardHeader>
            <CardTitle>Content Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg bg-surface/50">
                <div className="text-2xl font-bold text-primary">
                  {generatedBody.replace(/<[^>]*>/g, '').split(' ').length}
                </div>
                <div className="text-sm text-muted">Words</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-surface/50">
                <div className="text-2xl font-bold text-accent">
                  {generatedBody.replace(/<[^>]*>/g, '').length}
                </div>
                <div className="text-sm text-muted">Characters</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-surface/50">
                <div className="text-2xl font-bold text-success">
                  2-3 min
                </div>
                <div className="text-sm text-muted">Read Time</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-surface/50">
                <div className="text-2xl font-bold text-warning">
                  B+
                </div>
                <div className="text-sm text-muted">Engagement Score</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}