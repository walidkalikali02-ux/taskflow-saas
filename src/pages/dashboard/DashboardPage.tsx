
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import {
  CheckSquare,
  Zap,
  Users,
  TrendingUp,
  Clock,
  ArrowRight,
  Plus,
  MoreHorizontal,
  FileText,
  Sparkles,
  ArrowUpRight,
  Activity,
  Calendar,
  FolderKanban,
  Bell,
  Search,
  Settings,
  BarChart3
} from 'lucide-react';
import { useWorkspaceStore, useAutomationStore, useBillingStore, useAuthStore, useNotificationStore } from '@/stores';
import { formatDistanceToNow, format } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { cn } from '@/lib/utils';

// Sparkline chart component for stat cards
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((val - min) / range) * 100;
    return `${x},${y}`;
  }).join(' ');
  
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        points={points}
        vectorEffect="non-scaling-stroke"
      />
      <defs>
        <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        fill={`url(#gradient-${color})`}
        points={`0,100 ${points} 100,100`}
      />
    </svg>
  );
}

// Quick action button component
function QuickAction({ 
  icon: Icon, 
  label, 
  onClick, 
  variant = 'default' 
}: { 
  icon: React.ElementType; 
  label: string; 
  onClick: () => void;
  variant?: 'default' | 'primary' | 'ghost';
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          onClick={onClick}
          className={cn(
            "flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-200 group",
            variant === 'primary' 
              ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md" 
              : variant === 'ghost'
              ? "hover:bg-accent"
              : "bg-card border hover:border-primary/50 hover:shadow-sm"
          )}
        >
          <div className={cn(
            "h-10 w-10 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-110",
            variant === 'primary' ? "bg-primary-foreground/20" : "bg-muted"
          )}>
            <Icon className="h-5 w-5" />
          </div>
          <span className="text-xs font-medium">{label}</span>
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );
}

// Activity item component
function ActivityItem({ 
  type, 
  title, 
  description, 
  time,
  user 
}: { 
  type: 'task' | 'automation' | 'member' | 'system';
  title: string;
  description: string;
  time: Date;
  user?: { name: string; avatar?: string };
}) {
  const { i18n } = useTranslation();
  const dateLocale = i18n.language === 'ar' ? ar : enUS;
  
  const icons = {
    task: CheckSquare,
    automation: Zap,
    member: Users,
    system: Activity
  };
  
  const colors = {
    task: 'text-blue-600 bg-blue-100',
    automation: 'text-amber-600 bg-amber-100',
    member: 'text-emerald-600 bg-emerald-100',
    system: 'text-violet-600 bg-violet-100'
  };
  
  const Icon = icons[type];
  
  return (
    <div className="flex items-start gap-3 py-3 border-b last:border-0">
      <div className={cn("h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0", colors[type])}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{title}</p>
        <p className="text-xs text-muted-foreground truncate">{description}</p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          {formatDistanceToNow(time, { addSuffix: true, locale: dateLocale })}
        </p>
      </div>
      {user && (
        <Avatar className="h-6 w-6 flex-shrink-0">
          <AvatarFallback className="text-[10px] bg-muted">
            {user.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

export function DashboardPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { tasks, workspaces } = useWorkspaceStore();
  const { rules, logs } = useAutomationStore();
  const { getUsagePercentage } = useBillingStore();
  const { unreadCount } = useNotificationStore();

  const dateLocale = i18n.language === 'ar' ? ar : enUS;
  const isRTL = i18n.language === 'ar';

  // Calculate stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress').length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const activeAutomations = rules.filter(r => r.enabled).length;
  const recentRuns = logs.slice(0, 5);

  const automationUsage = getUsagePercentage('automation_runs');
  const storageUsage = getUsagePercentage('storage_bytes');

  // Recent tasks sorted by updatedAt
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 6);

  // Mock activity feed data (in real app, this would come from an API)
  const activities = [
    { type: 'task' as const, title: 'Website redesign completed', description: 'Moved to Done by Sarah Chen', time: new Date(Date.now() - 1000 * 60 * 15), user: { name: 'Sarah Chen' } },
    { type: 'automation' as const, title: 'Email notification sent', description: 'Triggered by task completion', time: new Date(Date.now() - 1000 * 60 * 45), user: { name: 'System' } },
    { type: 'member' as const, title: 'Alex joined the team', description: 'Added to Marketing workspace', time: new Date(Date.now() - 1000 * 60 * 60 * 2), user: { name: 'Alex Rivera' } },
    { type: 'task' as const, title: 'Q4 Planning started', description: 'New project created by Mike', time: new Date(Date.now() - 1000 * 60 * 60 * 3), user: { name: 'Mike Johnson' } },
  ];

  // Sparkline data for stat trends
  const sparklineData = [65, 72, 68, 75, 82, 78, 85, 88, 92, 90, 95, 100];

  const statsCards = [
    {
      title: t('tasks.title'),
      value: totalTasks,
      subtitle: `${completedTasks} done, ${inProgressTasks} in progress`,
      trend: `+${completionRate}% completion`,
      icon: CheckSquare,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      sparklineColor: '#2563eb',
      onClick: () => navigate('/tasks')
    },
    {
      title: t('automation.title'),
      value: activeAutomations,
      subtitle: `${rules.length} total rules`,
      trend: '+12% this week',
      icon: Zap,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      sparklineColor: '#d97706',
      onClick: () => navigate('/automations')
    },
    {
      title: t('navigation.workspaces'),
      value: workspaces.length,
      subtitle: `${tasks.filter(t => t.status === 'in_progress').length} active tasks`,
      trend: '+3 new this month',
      icon: Users,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      sparklineColor: '#059669',
      onClick: () => navigate('/workspaces')
    },
    {
      title: t('analytics.metrics.successRate'),
      value: `${logs.length > 0 ? Math.round((logs.filter(l => l.status === 'success').length / logs.length) * 100) : 0}%`,
      subtitle: `${recentRuns.length} runs today`,
      trend: '+5% from yesterday',
      icon: TrendingUp,
      color: 'text-violet-600',
      bgColor: 'bg-violet-50',
      borderColor: 'border-violet-200',
      sparklineColor: '#7c3aed',
      onClick: () => navigate('/analytics')
    }
  ];

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">{getGreeting()}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {user?.firstName ? `${getGreeting()}, ${user.firstName}!` : getGreeting()}
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your projects today.
          </p>
        </div>
        
        {/* Quick Actions */}
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="icon" 
            className="relative"
            onClick={() => navigate('/notifications')}
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-[10px] flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </Button>
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => navigate('/search')}
          >
            <Search className="h-4 w-4" />
          </Button>
          <Button 
            onClick={() => navigate('/tasks/new')} 
            className="gap-2 shadow-sm"
          >
            <Plus className="h-4 w-4" />
            {t('tasks.create')}
          </Button>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        <QuickAction 
          icon={Plus} 
          label="New Task" 
          onClick={() => navigate('/tasks/new')}
          variant="primary"
        />
        <QuickAction 
          icon={FolderKanban} 
          label="Workspace" 
          onClick={() => navigate('/workspaces')}
        />
        <QuickAction 
          icon={Zap} 
          label="Automation" 
          onClick={() => navigate('/automations/new')}
        />
        <QuickAction 
          icon={Calendar} 
          label="Schedule" 
          onClick={() => navigate('/tasks')}
        />
        <QuickAction 
          icon={BarChart3} 
          label="Analytics" 
          onClick={() => navigate('/analytics')}
        />
        <QuickAction 
          icon={Settings} 
          label="Settings" 
          onClick={() => navigate('/settings')}
        />
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat, index) => (
          <Card 
            key={index} 
            className={cn(
              "overflow-hidden border shadow-sm cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 group",
              stat.borderColor
            )}
            onClick={stat.onClick}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={cn("h-8 w-8 rounded-lg flex items-center justify-center", stat.bgColor, stat.color)}>
                  <stat.icon className="h-4 w-4" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-bold tracking-tight">{stat.value}</div>
                <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                  <ArrowUpRight className="h-3 w-3" />
                  {stat.trend}
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
              <div className="h-12 w-full mt-2">
                <Sparkline data={sparklineData} color={stat.sparklineColor} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Dashboard Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Tasks - Takes 8 columns */}
        <Card className="lg:col-span-8 border shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">{t('tasks.recent')}</CardTitle>
                <CardDescription>
                  You have {totalTasks} tasks across {workspaces.length} workspaces
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => navigate('/tasks')}>
                  View All
                </Button>
                <Button size="sm" className="gap-1" onClick={() => navigate('/tasks/new')}>
                  <Plus className="h-4 w-4" />
                  New
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {recentTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                  <FileText className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <h3 className="text-lg font-semibold mb-1">No tasks yet</h3>
                <p className="text-sm text-muted-foreground max-w-sm mb-4">
                  Get started by creating your first task. You can organize them by workspace and track progress.
                </p>
                <Button onClick={() => navigate('/tasks')}>
                  {t('tasks.createFirst')}
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                {recentTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-3 rounded-xl border bg-card/50 hover:bg-accent/50 transition-all duration-200 cursor-pointer group"
                    onClick={() => navigate(`/tasks/${task.id}`)}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "h-10 w-10 rounded-xl flex items-center justify-center border-2 transition-colors",
                        task.status === 'done' ? "bg-green-50 text-green-600 border-green-200" :
                        task.status === 'in_progress' ? "bg-blue-50 text-blue-600 border-blue-200" :
                        "bg-gray-50 text-gray-500 border-gray-200"
                      )}>
                        <CheckSquare className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium leading-none group-hover:text-primary transition-colors">
                          {task.title}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{workspaces.find(w => w.id === task.workspaceId)?.name || 'No Workspace'}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatDistanceToNow(new Date(task.updatedAt), { addSuffix: true, locale: dateLocale })}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {task.priority === 'high' && (
                        <Badge variant="destructive" className="text-[10px]">
                          {t('tasks.priorities.high')}
                        </Badge>
                      )}
                      {task.priority === 'medium' && (
                        <Badge variant="secondary" className="text-[10px]">
                          {t('tasks.priorities.medium')}
                        </Badge>
                      )}
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Right Sidebar - Activity & Stats */}
        <div className="lg:col-span-4 space-y-6">
          {/* Activity Feed */}
          <Card className="border shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Recent Activity</CardTitle>
                  <CardDescription>Latest updates from your team</CardDescription>
                </div>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[280px]">
                <div className="space-y-1 pr-4">
                  {activities.map((activity, index) => (
                    <ActivityItem key={index} {...activity} />
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* System Usage */}
          <Card className="border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">System Usage</CardTitle>
              <CardDescription>Your plan usage this month</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-amber-600" />
                    <span>Automation Runs</span>
                  </div>
                  <span className="font-medium">{automationUsage}%</span>
                </div>
                <Progress value={automationUsage} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {Math.round(automationUsage * 0.1)} / 1,000 runs used
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-blue-600" />
                    <span>Storage</span>
                  </div>
                  <span className="font-medium">{storageUsage}%</span>
                </div>
                <Progress value={storageUsage} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {Math.round(storageUsage * 0.05)} / 10 GB used
                </p>
              </div>

              <Button 
                variant="outline" 
                size="sm" 
                className="w-full"
                onClick={() => navigate('/billing')}
              >
                View Billing
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Automation Status */}
          <Card className="border shadow-sm bg-gradient-to-br from-violet-50/50 to-transparent">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Automation Status</CardTitle>
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-medium text-green-600">Active</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  {activeAutomations} rules running across {workspaces.length} workspaces
                </p>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => navigate('/automations')}
                  >
                    View Rules
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1"
                    onClick={() => navigate('/automations/new')}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Create
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
