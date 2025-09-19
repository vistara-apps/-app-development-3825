import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Textarea } from '../ui/Textarea'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/Tabs'
import { Share2, RefreshCw, Copy, Download, Twitter, Linkedin, MessageSquare } from 'lucide-react'
import { repurposeForSocial } from '../../lib/openai'

export function ContentRepurposingTool() {
  const [emailContent, setEmailContent] = useState('')
  const [repurposedContent, setRepurposedContent] = useState({
    twitter: '',
    linkedin: '',
    sms: ''
  })
  const [isLoading, setIsLoading] = useState({
    twitter: false,
    linkedin: false,
    sms: false
  })
  const [activeTab, setActiveTab] = useState('twitter')

  const platforms = [
    {
      id: 'twitter',
      name: 'Twitter',
      icon: Twitter,
      description: 'Short, engaging tweets with hashtags',
      limit: '280 characters',
      color: 'text-blue-400'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: Linkedin,
      description: 'Professional posts for business audience',
      limit: '1,300 characters',
      color: 'text-blue-600'
    },
    {
      id: 'sms',
      name: 'SMS',
      icon: MessageSquare,
      description: 'Direct, concise text messages',
      limit: '160 characters',
      color: 'text-green-500'
    }
  ]

  const handleRepurpose = async (platform) => {
    if (!emailContent.trim()) return
    
    setIsLoading(prev => ({ ...prev, [platform]: true }))
    
    try {
      const content = await repurposeForSocial(emailContent, platform)
      setRepurposedContent(prev => ({
        ...prev,
        [platform]: content
      }))
    } catch (error) {
      console.error(`Error repurposing for ${platform}:`, error)
    } finally {
      setIsLoading(prev => ({ ...prev, [platform]: false }))
    }
  }

  const handleRepurposeAll = async () => {
    if (!emailContent.trim()) return
    
    for (const platform of platforms) {
      await handleRepurpose(platform.id)
    }
  }

  const copyToClipboard = (content) => {
    navigator.clipboard.writeText(content)
    // You could add a toast notification here
  }

  const getCharacterCount = (content) => {
    return content.length
  }

  const getCharacterColor = (content, platform) => {
    const limits = { twitter: 280, linkedin: 1300, sms: 160 }
    const count = getCharacterCount(content)
    const limit = limits[platform]
    
    if (count > limit) return 'text-danger'
    if (count > limit * 0.9) return 'text-warning'
    return 'text-muted'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-10 h-10 bg-accent/20 rounded-lg">
          <Share2 className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-text">Content Repurposing Tool</h2>
          <p className="text-muted">Transform email content for social media and SMS</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card>
          <CardHeader>
            <CardTitle>Email Content</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Paste your email content here to repurpose for different channels..."
              value={emailContent}
              onChange={(e) => setEmailContent(e.target.value)}
              className="min-h-[300px]"
            />
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">
                {getCharacterCount(emailContent)} characters
              </span>
              <div className="space-x-2">
                <Button 
                  onClick={handleRepurposeAll}
                  disabled={!emailContent.trim() || Object.values(isLoading).some(Boolean)}
                >
                  {Object.values(isLoading).some(Boolean) ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Repurposing...
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4 mr-2" />
                      Repurpose All
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Output Section */}
        <Card>
          <CardHeader>
            <CardTitle>Repurposed Content</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                {platforms.map((platform) => (
                  <TabsTrigger key={platform.id} value={platform.id}>
                    <platform.icon className={`w-4 h-4 mr-2 ${platform.color}`} />
                    {platform.name}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              {platforms.map((platform) => (
                <TabsContent key={platform.id} value={platform.id} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-text">{platform.name}</h4>
                      <p className="text-sm text-muted">{platform.description}</p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleRepurpose(platform.id)}
                      disabled={!emailContent.trim() || isLoading[platform.id]}
                    >
                      {isLoading[platform.id] ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <RefreshCw className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  
                  <div className="relative">
                    <Textarea
                      value={repurposedContent[platform.id]}
                      onChange={(e) => setRepurposedContent(prev => ({
                        ...prev,
                        [platform.id]: e.target.value
                      }))}
                      placeholder={`Generated ${platform.name} content will appear here...`}
                      className="min-h-[200px] pr-10"
                    />
                    
                    {repurposedContent[platform.id] && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="absolute top-3 right-3"
                        onClick={() => copyToClipboard(repurposedContent[platform.id])}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Character limit: {platform.limit}</span>
                    <span className={getCharacterColor(repurposedContent[platform.id], platform.id)}>
                      {getCharacterCount(repurposedContent[platform.id])} characters
                    </span>
                  </div>
                  
                  {repurposedContent[platform.id] && (
                    <div className="p-4 rounded-lg bg-surface/50 border border-border">
                      <h5 className="font-medium text-text mb-2">Preview</h5>
                      <div className="text-sm text-text whitespace-pre-wrap">
                        {repurposedContent[platform.id]}
                      </div>
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Usage Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Platform-Specific Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {platforms.map((platform) => (
              <div key={platform.id} className="p-4 rounded-lg bg-surface/50">
                <div className="flex items-center space-x-2 mb-3">
                  <platform.icon className={`w-5 h-5 ${platform.color}`} />
                  <h4 className="font-medium text-text">{platform.name}</h4>
                </div>
                
                <ul className="space-y-1 text-sm text-muted">
                  {platform.id === 'twitter' && (
                    <>
                      <li>• Keep it under 280 characters</li>
                      <li>• Use 1-2 relevant hashtags</li>
                      <li>• Include engaging visuals</li>
                      <li>• Ask questions to drive engagement</li>
                    </>
                  )}
                  
                  {platform.id === 'linkedin' && (
                    <>
                      <li>• Professional, value-driven content</li>
                      <li>• Use native video when possible</li>
                      <li>• Tag relevant connections</li>
                      <li>• Include industry insights</li>
                    </>
                  )}
                  
                  {platform.id === 'sms' && (
                    <>
                      <li>• Keep messages under 160 characters</li>
                      <li>• Include clear call-to-action</li>
                      <li>• Use personalization tokens</li>
                      <li>• Time messages appropriately</li>
                    </>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}