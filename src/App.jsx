import React, { useState } from 'react'
import { Header } from './components/Layout/Header'
import { SubjectLineOptimizer } from './components/Features/SubjectLineOptimizer'
import { EmailBodySuggester } from './components/Features/EmailBodySuggester'
import { CampaignBenchmarking } from './components/Features/CampaignBenchmarking'
import { DeliverabilityScoring } from './components/Features/DeliverabilityScoring'
import { ContentRepurposingTool } from './components/Features/ContentRepurposingTool'
import { TeamCollaboration } from './components/Features/TeamCollaboration'
import { ABTestManager } from './components/Features/ABTestManager'
import { Card, CardHeader, CardTitle, CardContent } from './components/ui/Card'
import { Button } from './components/ui/Button'
import { 
  Sparkles, 
  FileText, 
  BarChart3, 
  Shield, 
  Share2, 
  Users, 
  TestTube,
  Mail,
  TrendingUp,
  Zap
} from 'lucide-react'

function App() {
  const [activeFeature, setActiveFeature] = useState('dashboard')

  const features = [
    {
      id: 'subject-line-optimizer',
      name: 'Subject Line Optimizer',
      description: 'AI-powered subject line generation and scoring',
      icon: Sparkles,
      component: SubjectLineOptimizer
    },
    {
      id: 'email-body-suggester',
      name: 'Email Body Suggester',
      description: 'Generate compelling email content with AI',
      icon: FileText,
      component: EmailBodySuggester
    },
    {
      id: 'campaign-benchmarking',
      name: 'Campaign Benchmarking',
      description: 'Compare performance against industry standards',
      icon: BarChart3,
      component: CampaignBenchmarking
    },
    {
      id: 'deliverability-scoring',
      name: 'Deliverability Scoring',
      description: 'Analyze and optimize email deliverability',
      icon: Shield,
      component: DeliverabilityScoring
    },
    {
      id: 'content-repurposing',
      name: 'Content Repurposing',
      description: 'Adapt email content for social media and SMS',
      icon: Share2,
      component: ContentRepurposingTool
    },
    {
      id: 'team-collaboration',
      name: 'Team Collaboration',
      description: 'Collaborate on campaigns with your team',
      icon: Users,
      component: TeamCollaboration
    },
    {
      id: 'ab-test-manager',
      name: 'A/B Test Manager',
      description: 'Optimize campaigns through data-driven testing',
      icon: TestTube,
      component: ABTestManager
    }
  ]

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="text-center py-12">
        <div className="flex items-center justify-center w-20 h-20 bg-accent/20 rounded-2xl mx-auto mb-6">
          <Zap className="w-10 h-10 text-accent" />
        </div>
        <h1 className="text-4xl font-bold text-text mb-4">
          Ignite your email campaigns with AI
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto mb-8">
          SparkFlow AI helps marketers generate, optimize, and analyze email campaigns with 
          powerful AI-driven features for better engagement and deliverability.
        </p>
        <Button size="lg" onClick={() => setActiveFeature('subject-line-optimizer')}>
          <Sparkles className="w-5 h-5 mr-2" />
          Get Started
        </Button>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Card 
            key={feature.id} 
            className="cursor-pointer hover:border-accent/50 transition-all group"
            onClick={() => setActiveFeature(feature.id)}
          >
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors">
                  <feature.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-lg">{feature.name}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted text-sm">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>Quick Stats</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">2,847</div>
              <div className="text-sm text-muted">Emails Optimized</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success mb-2">+23%</div>
              <div className="text-sm text-muted">Avg Open Rate Increase</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-warning mb-2">94%</div>
              <div className="text-sm text-muted">Deliverability Score</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">18</div>
              <div className="text-sm text-muted">A/B Tests Running</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const ActiveComponent = features.find(f => f.id === activeFeature)?.component

  return (
    <div className="app-shell">
      <Header />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Navigation */}
          <div className="mb-8">
            <nav className="flex items-center space-x-1 overflow-x-auto pb-2">
              <Button
                variant={activeFeature === 'dashboard' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setActiveFeature('dashboard')}
                className="whitespace-nowrap"
              >
                Dashboard
              </Button>
              {features.map((feature) => (
                <Button
                  key={feature.id}
                  variant={activeFeature === feature.id ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setActiveFeature(feature.id)}
                  className="whitespace-nowrap"
                >
                  <feature.icon className="w-4 h-4 mr-2" />
                  {feature.name}
                </Button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="min-h-screen">
            {activeFeature === 'dashboard' ? renderDashboard() : (
              ActiveComponent && <ActiveComponent />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App