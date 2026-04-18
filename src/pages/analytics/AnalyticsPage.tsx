import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, TrendingUp, CheckSquare, Zap, Download, Calendar as CalendarIcon, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useAutomationStore, useWorkspaceStore } from '@/stores';
import { cn } from '@/lib/utils';

type StatCardProps = {
  title: string;
  value: ReactNode;
  icon: LucideIcon;
  trend?: 'up' | 'down';
  trendValue?: string;
  description: string;
};

const StatCard = ({ title, value, icon: Icon, trend, trendValue, description }: StatCardProps) => (
  <Card className="hover:shadow-md transition-shadow duration-200">
    <CardContent className="p-6">
      <div className="flex items-center justify-between space-x-4">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-primary/10 rounded-full">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
        </div>
        {trend && (
          <div className={cn("flex items-center text-xs font-medium px-2 py-1 rounded-full", 
            trend === 'up' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          )}>
            {trend === 'up' ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
            {trendValue}
          </div>
        )}
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-bold tracking-tight">{value}</h3>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </div>
    </CardContent>
  </Card>
);

export function AnalyticsPage() {
  const { t } = useTranslation();
  const { rules, logs } = useAutomationStore();
  const { tasks } = useWorkspaceStore();

  const totalRuns = logs.length;
  const successRate = logs.length > 0
    ? Math.round((logs.filter(l => l.status === 'success').length / logs.length) * 100)
    : 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('analytics.title')}</h1>
          <p className="text-muted-foreground mt-1">{t('analytics.overview')}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="h-9">
            <CalendarIcon className="mr-2 h-4 w-4" />
            <span>Last 30 Days</span>
          </Button>
          <Button variant="outline" className="h-9">
            <Download className="mr-2 h-4 w-4" />
            {t('analytics.reports.download')}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-8">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="overview" className="data-[state=active]:bg-background">{t('analytics.overview')}</TabsTrigger>
          <TabsTrigger value="automations" className="data-[state=active]:bg-background">{t('analytics.automations')}</TabsTrigger>
          <TabsTrigger value="tasks" className="data-[state=active]:bg-background">{t('analytics.tasks')}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard 
              title={t('tasks.title')} 
              value={tasks.length} 
              icon={CheckSquare}
              trend="up"
              trendValue="+12%"
              description="Tasks created this month"
            />
            <StatCard 
              title={t('automation.title')} 
              value={rules.length} 
              icon={Zap}
              trend="up"
              trendValue="+4%"
              description="Active automations"
            />
            <StatCard 
              title={t('analytics.metrics.totalRuns')} 
              value={totalRuns} 
              icon={BarChart3}
              trend="up"
              trendValue="+24%"
              description="Automation executions"
            />
            <StatCard 
              title={t('analytics.metrics.successRate')} 
              value={`${successRate}%`} 
              icon={TrendingUp}
              trend={successRate >= 90 ? "up" : "down"}
              trendValue={successRate >= 90 ? "+2%" : "-5%"}
              description="Average success rate"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Activity Overview</CardTitle>
                <CardDescription>Daily task completion and automation runs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px] flex items-end justify-between gap-2 p-4 pt-12">
                  {/* CSS Chart Placeholder */}
                  {[40, 65, 45, 80, 55, 70, 45, 60, 75, 50, 85, 65, 45, 70, 55, 80, 60, 50, 75, 65, 55, 85, 70, 60, 80, 75, 65, 55, 70, 85].map((h, i) => (
                    <div key={i} className="w-full bg-primary/10 rounded-t-sm hover:bg-primary/20 transition-colors relative group" style={{ height: `${h}%` }}>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded shadow opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                        {h} actions
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-4 text-xs text-muted-foreground px-2">
                  <span>30 days ago</span>
                  <span>Today</span>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest system events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="p-2 bg-muted rounded-full shrink-0">
                          <Activity className="h-4 w-4 text-primary" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-medium leading-none">New task created</p>
                          <p className="text-xs text-muted-foreground">2 minutes ago by John Doe</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="automations">
          <Card>
            <CardHeader>
              <CardTitle>{t('analytics.automations')}</CardTitle>
              <CardDescription>Detailed breakdown of automation performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] flex items-center justify-center border-2 border-dashed rounded-lg bg-muted/50">
                <div className="text-center">
                  <BarChart3 className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium">No automation data available</h3>
                  <p className="text-muted-foreground mt-1">Create and run automations to see analytics here.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks">
          <Card>
            <CardHeader>
              <CardTitle>{t('analytics.tasks')}</CardTitle>
              <CardDescription>Task completion and velocity metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] flex items-center justify-center border-2 border-dashed rounded-lg bg-muted/50">
                <div className="text-center">
                  <CheckSquare className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium">No task data available</h3>
                  <p className="text-muted-foreground mt-1">Complete tasks to generate analytics reports.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
