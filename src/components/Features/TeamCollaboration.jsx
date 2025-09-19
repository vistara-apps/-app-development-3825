import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'
import { Users, Plus, MessageCircle, Clock, CheckCircle, User, Mail } from 'lucide-react'

export function TeamCollaboration() {
  const [activeProject, setActiveProject] = useState('campaign-launch')
  const [newComment, setNewComment] = useState('')
  const [showInviteForm, setShowInviteForm] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')

  // Mock data
  const projects = [
    {
      id: 'campaign-launch',
      name: 'Product Launch Campaign',
      status: 'in-progress',
      dueDate: '2024-02-15',
      members: 4,
      tasks: 8,
      completed: 5
    },
    {
      id: 'newsletter-q1',
      name: 'Q1 Newsletter Series',
      status: 'planning',
      dueDate: '2024-02-20',
      members: 3,
      tasks: 12,
      completed: 2
    }
  ]

  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah@company.com',
      role: 'Campaign Manager',
      avatar: 'SJ',
      status: 'online'
    },
    {
      id: 2,
      name: 'Mike Chen',
      email: 'mike@company.com',
      role: 'Content Writer',
      avatar: 'MC',
      status: 'away'
    },
    {
      id: 3,
      name: 'Emily Davis',
      email: 'emily@company.com',
      role: 'Designer',
      avatar: 'ED',
      status: 'offline'
    }
  ]

  const tasks = [
    {
      id: 1,
      title: 'Write product announcement email',
      assignee: 'Mike Chen',
      status: 'completed',
      dueDate: '2024-01-20',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Design email template',
      assignee: 'Emily Davis',
      status: 'in-progress',
      dueDate: '2024-01-22',
      priority: 'high'
    },
    {
      id: 3,
      title: 'Set up automation sequence',
      assignee: 'Sarah Johnson',
      status: 'pending',
      dueDate: '2024-01-25',
      priority: 'medium'
    }
  ]

  const comments = [
    {
      id: 1,
      author: 'Sarah Johnson',
      content: 'Updated the subject line based on A/B test results. Open rate improved by 15%!',
      timestamp: '2 hours ago',
      avatar: 'SJ'
    },
    {
      id: 2,
      author: 'Mike Chen',
      content: 'The new copy is ready for review. I\'ve focused on benefits rather than features.',
      timestamp: '4 hours ago',
      avatar: 'MC'
    },
    {
      id: 3,
      author: 'Emily Davis',
      content: 'Mockups are attached. Let me know if you need any adjustments to the layout.',
      timestamp: '1 day ago',
      avatar: 'ED'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success'
      case 'in-progress': return 'text-warning'
      case 'pending': return 'text-muted'
      default: return 'text-muted'
    }
  }

  const getStatusBg = (status) => {
    switch (status) {
      case 'completed': return 'bg-success/10 border-success/20'
      case 'in-progress': return 'bg-warning/10 border-warning/20'
      case 'pending': return 'bg-surface/50 border-border'
      default: return 'bg-surface/50 border-border'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-danger'
      case 'medium': return 'border-l-warning'
      case 'low': return 'border-l-accent'
      default: return 'border-l-border'
    }
  }

  const handleInviteMember = () => {
    if (inviteEmail.trim()) {
      // Handle invite logic here
      setInviteEmail('')
      setShowInviteForm(false)
    }
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      // Handle comment addition logic here
      setNewComment('')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/20 rounded-lg">
          <Users className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-text">Team Collaboration</h2>
          <p className="text-muted">Collaborate on campaigns with your team</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Team Members */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Team Members</span>
              </CardTitle>
              <Button
                size="sm"
                onClick={() => setShowInviteForm(!showInviteForm)}
              >
                <Plus className="w-4 h-4 mr-1" />
                Invite
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {showInviteForm && (
              <div className="p-3 rounded-lg bg-surface/50 border border-border space-y-3">
                <Input
                  type="email"
                  placeholder="Enter email address..."
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
                <div className="flex space-x-2">
                  <Button size="sm" onClick={handleInviteMember}>
                    Send Invite
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setShowInviteForm(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
            
            <div className="space-y-3">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center space-x-3 p-3 rounded-lg bg-surface/50">
                  <div className="relative">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-sm font-medium text-white">
                      {member.avatar}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-bg ${
                      member.status === 'online' ? 'bg-success' :
                      member.status === 'away' ? 'bg-warning' : 'bg-muted'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-text truncate">{member.name}</h4>
                    <p className="text-sm text-muted truncate">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Project Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Tasks</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-3 rounded-lg border border-l-4 ${getStatusBg(task.status)} ${getPriorityColor(task.priority)}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-text text-sm">{task.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full bg-surface ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>{task.assignee}</span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{task.dueDate}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Project Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageCircle className="w-5 h-5" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="flex space-x-3">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-xs font-medium text-bg">
                    {comment.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h5 className="font-medium text-text text-sm">{comment.author}</h5>
                      <span className="text-xs text-muted">{comment.timestamp}</span>
                    </div>
                    <p className="text-sm text-text">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Projects Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Active Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  activeProject === project.id
                    ? 'border-accent bg-accent/10'
                    : 'border-border hover:border-accent/50'
                }`}
                onClick={() => setActiveProject(project.id)}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-text">{project.name}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusBg(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg font-semibold text-accent">{project.members}</div>
                    <div className="text-xs text-muted">Members</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-warning">{project.completed}/{project.tasks}</div>
                    <div className="text-xs text-muted">Tasks</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-primary">
                      {Math.round((project.completed / project.tasks) * 100)}%
                    </div>
                    <div className="text-xs text-muted">Complete</div>
                  </div>
                </div>
                
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs text-muted mb-1">
                    <span>Progress</span>
                    <span>Due: {project.dueDate}</span>
                  </div>
                  <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent transition-all"
                      style={{ width: `${(project.completed / project.tasks) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Comments Section */}
      <Card>
        <CardHeader>
          <CardTitle>Team Discussion</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-sm font-medium text-white">
              U
            </div>
            <div className="flex-1">
              <Textarea
                placeholder="Add a comment or update..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[80px]"
              />
              <div className="flex justify-end mt-2">
                <Button size="sm" onClick={handleAddComment} disabled={!newComment.trim()}>
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Post Comment
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}