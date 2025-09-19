import React, { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { TrendingUp, BarChart3, Target, Award } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

export function CampaignBenchmarking() {
  const [selectedIndustry, setSelectedIndustry] = useState('technology')
  const [selectedMetric, setSelectedMetric] = useState('openRate')
  const [benchmarkData, setBenchmarkData] = useState([])

  // Mock benchmark data
  const industryBenchmarks = {
    technology: {
      openRate: 22.5,
      clickRate: 3.8,
      conversionRate: 2.1,
      unsubscribeRate: 0.5
    },
    retail: {
      openRate: 18.2,
      clickRate: 2.9,
      conversionRate: 1.8,
      unsubscribeRate: 0.7
    },
    healthcare: {
      openRate: 24.1,
      clickRate: 4.2,
      conversionRate: 2.5,
      unsubscribeRate: 0.3
    },
    finance: {
      openRate: 19.8,
      clickRate: 3.1,
      conversionRate: 1.9,
      unsubscribeRate: 0.4
    }
  }

  const mockCampaignData = [
    { name: 'Campaign 1', openRate: 28.5, clickRate: 4.2, conversionRate: 2.8 },
    { name: 'Campaign 2', openRate: 24.1, clickRate: 3.9, conversionRate: 2.3 },
    { name: 'Campaign 3', openRate: 31.2, clickRate: 5.1, conversionRate: 3.2 },
    { name: 'Campaign 4', openRate: 26.8, clickRate: 4.5, conversionRate: 2.9 },
    { name: 'Campaign 5', openRate: 29.3, clickRate: 4.8, conversionRate: 3.1 },
  ]

  const trendData = [
    { month: 'Jan', yourAvg: 25.2, industry: 22.5 },
    { month: 'Feb', yourAvg: 26.8, industry: 22.1 },
    { month: 'Mar', yourAvg: 28.1, industry: 22.8 },
    { month: 'Apr', yourAvg: 27.5, industry: 23.2 },
    { month: 'May', yourAvg: 29.3, industry: 23.0 },
    { month: 'Jun', yourAvg: 30.1, industry: 23.5 },
  ]

  const yourAverage = mockCampaignData.reduce((sum, campaign) => sum + campaign[selectedMetric], 0) / mockCampaignData.length
  const industryAverage = industryBenchmarks[selectedIndustry][selectedMetric]
  const performance = ((yourAverage - industryAverage) / industryAverage * 100).toFixed(1)

  const getPerformanceColor = (perf) => {
    return parseFloat(perf) > 0 ? 'text-success' : 'text-danger'
  }

  const getPerformanceIcon = (perf) => {
    return parseFloat(perf) > 0 ? '↗' : '↘'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-10 h-10 bg-warning/20 rounded-lg">
          <BarChart3 className="w-5 h-5 text-warning" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-text">Campaign Benchmarking</h2>
          <p className="text-muted">Compare your performance against industry standards</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4">
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-text">Industry:</label>
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="h-9 rounded-md border border-border bg-surface px-3 py-1 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="technology">Technology</option>
            <option value="retail">Retail</option>
            <option value="healthcare">Healthcare</option>
            <option value="finance">Finance</option>
          </select>
        </div>
        
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-text">Metric:</label>
          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            className="h-9 rounded-md border border-border bg-surface px-3 py-1 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="openRate">Open Rate</option>
            <option value="clickRate">Click Rate</option>
            <option value="conversionRate">Conversion Rate</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Key Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5" />
              <span>Your Performance</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">
                {yourAverage.toFixed(1)}%
              </div>
              <div className="text-sm text-muted capitalize">
                {selectedMetric.replace('Rate', ' Rate')}
              </div>
            </div>
            
            <div className="text-center p-3 rounded-lg bg-surface/50">
              <div className="text-sm text-muted mb-1">vs Industry Average</div>
              <div className={`text-lg font-semibold ${getPerformanceColor(performance)}`}>
                {getPerformanceIcon(performance)} {Math.abs(performance)}%
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Industry Avg</span>
                <span className="text-text">{industryAverage}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Your Avg</span>
                <span className="text-accent font-medium">{yourAverage.toFixed(1)}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Campaign Comparison Chart */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Campaign Performance Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockCampaignData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 25%)" />
                <XAxis dataKey="name" stroke="hsl(220 15% 60%)" />
                <YAxis stroke="hsl(220 15% 60%)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(220 25% 20%)',
                    border: '1px solid hsl(220 20% 25%)',
                    borderRadius: '8px',
                    color: 'hsl(220 15% 90%)'
                  }}
                />
                <Bar dataKey={selectedMetric} fill="hsl(160 60% 50%)" radius={[4, 4, 0, 0]} />
                <Bar 
                  dataKey={() => industryAverage} 
                  fill="hsl(220 15% 60%)" 
                  opacity={0.3}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Trend Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>6-Month Trend Analysis</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 25%)" />
              <XAxis dataKey="month" stroke="hsl(220 15% 60%)" />
              <YAxis stroke="hsl(220 15% 60%)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(220 25% 20%)',
                  border: '1px solid hsl(220 20% 25%)',
                  borderRadius: '8px',
                  color: 'hsl(220 15% 90%)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="yourAvg" 
                stroke="hsl(160 60% 50%)" 
                strokeWidth={3}
                name="Your Average"
              />
              <Line 
                type="monotone" 
                dataKey="industry" 
                stroke="hsl(220 15% 60%)" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Industry Average"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="w-5 h-5" />
            <span>Performance Insights & Recommendations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-success/10 border border-success/20">
              <h4 className="font-medium text-success mb-2">Strengths</h4>
              <ul className="space-y-1 text-sm text-text">
                <li>• {performance > 0 ? 'Above' : 'Below'} industry average performance</li>
                <li>• Consistent campaign delivery</li>
                <li>• Strong audience engagement</li>
              </ul>
            </div>
            
            <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
              <h4 className="font-medium text-warning mb-2">Opportunities</h4>
              <ul className="space-y-1 text-sm text-text">
                <li>• Optimize subject lines for better open rates</li>
                <li>• A/B test call-to-action buttons</li>
                <li>• Segment audience for targeted content</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}