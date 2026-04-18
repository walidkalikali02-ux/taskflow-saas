import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from '@/components/ui/dialog';
import {
  Plus,
  Search,
  MoreHorizontal,
  Copy,
  Trash2,
  History,
  Zap,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  LayoutGrid,
  List,
  Play,
  Settings
} from 'lucide-react';
import { useAutomationStore } from '@/stores';
import { formatDistanceToNow } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { cn } from '@/lib/utils';

export function AutomationsPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { rules, logs, enableRule, disableRule, duplicateRule, deleteRule } = useAutomationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRuleId, setSelectedRuleId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const dateLocale = i18n.language === 'ar' ? ar : enUS;

  const filteredRules = rules.filter(rule =>
    rule.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const enabledCount = rules.filter(r => r.enabled).length;
  const totalRuns = logs.length;
  const successRate = logs.length > 0
    ? Math.round((logs.filter(l => l.status === 'success').length / logs.length) * 100)
    : 0;

  const handleToggle = (ruleId: string, enabled: boolean) => {
    if (enabled) {
      enableRule(ruleId);
    } else {
      disableRule(ruleId);
    }
  };

  const getTriggerIcon = (triggerType: string) => {
    if (triggerType === 'task_created') {
      return <Zap className="h-4 w-4" />;
    }
    return <Zap className="h-4 w-4" />;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{t('automation.title')}</h1>
          <p className="text-muted-foreground mt-1">
            Automate your workflow with powerful rules and triggers.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => navigate('/automations/templates')} className="hidden sm:flex">
            <LayoutGrid className="mr-2 h-4 w-4" />
            {t('automation.templates')}
          </Button>
          <Button onClick={() => navigate('/automations/new')} className="shadow-sm">
            <Plus className="mr-2 h-4 w-4" />
            {t('automation.create')}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t('automation.totalRuns')}
            </CardTitle>
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRuns}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Lifetime executions
            </p>
          </CardContent>
        </Card>
        
        <Card className="border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t('automation.successRate')}
            </CardTitle>
             <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{successRate}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Successful executions
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t('automation.active')}
            </CardTitle>
             <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
              <Zap className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{enabledCount} <span className="text-sm font-normal text-muted-foreground">/ {rules.length}</span></div>
            <p className="text-xs text-muted-foreground mt-1">
              Active rules
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-muted/30 p-1 rounded-xl border border-border/50">
        <div className="relative flex-1 w-full md:max-w-sm group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            placeholder={t('search.placeholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-background/50 border-muted-foreground/20 focus:bg-background transition-all"
          />
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
           <div className="flex items-center bg-background/50 rounded-lg border border-border/50 p-1">
              <Button
                variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setViewMode('grid')}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
           </div>
        </div>
      </div>

      {/* Content */}
      {filteredRules.length === 0 ? (
        <Card className="border-dashed border-2 bg-muted/30">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Zap className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{t('automation.noAutomations')}</h3>
            <p className="text-muted-foreground max-w-sm mb-6">
              Create your first automation rule to streamline your workflow and save time.
            </p>
            <Button onClick={() => navigate('/automations/new')}>
              <Plus className="mr-2 h-4 w-4" />
              {t('automation.create')}
            </Button>
          </CardContent>
        </Card>
      ) : viewMode === 'list' ? (
        <div className="rounded-xl border border-border/60 bg-card overflow-hidden">
          {filteredRules.map((rule, index) => (
            <div
              key={rule.id}
              className={cn(
                "flex items-center justify-between p-4 hover:bg-muted/50 transition-colors group",
                index !== filteredRules.length - 1 && "border-b border-border/60"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "h-10 w-10 rounded-lg flex items-center justify-center transition-colors",
                  rule.enabled ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                )}>
                  {getTriggerIcon(rule.trigger.type)}
                </div>
                <div>
                  <h4 className="font-medium text-foreground group-hover:text-primary transition-colors cursor-pointer" onClick={() => navigate(`/automations/${rule.id}`)}>
                    {rule.name}
                  </h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <span>{t(`automation.triggers.${rule.trigger.type}`)}</span>
                    <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                    <span>{rule.actions.length} {t('automation.actions')}</span>
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-foreground">
                    {rule.executionCount} runs
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {rule.lastExecutedAt
                      ? formatDistanceToNow(new Date(rule.lastExecutedAt), { locale: dateLocale, addSuffix: true })
                      : t('automation.neverRun')}
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  <Switch
                    checked={rule.enabled}
                    onCheckedChange={(checked) => handleToggle(rule.id, checked)}
                  />
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => navigate(`/automations/${rule.id}`)}>
                        <Settings className="mr-2 h-4 w-4" />
                        {t('app.edit')}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => duplicateRule(rule.id)}>
                        <Copy className="mr-2 h-4 w-4" />
                        {t('automation.duplicate')}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSelectedRuleId(rule.id)}>
                        <History className="mr-2 h-4 w-4" />
                        {t('automation.executionHistory')}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        onClick={() => deleteRule(rule.id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        {t('app.delete')}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRules.map((rule) => (
            <Card key={rule.id} className="group hover:shadow-md transition-all duration-200 border-border/60 flex flex-col">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                 <div className={cn(
                    "h-10 w-10 rounded-lg flex items-center justify-center transition-colors",
                    rule.enabled ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  )}>
                    {getTriggerIcon(rule.trigger.type)}
                  </div>
                <div className="flex items-center gap-1">
                   <Switch
                      checked={rule.enabled}
                      onCheckedChange={(checked) => handleToggle(rule.id, checked)}
                      className="scale-75"
                    />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 text-muted-foreground hover:text-foreground">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => navigate(`/automations/${rule.id}`)}>
                          <Settings className="mr-2 h-4 w-4" />
                          {t('app.edit')}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => duplicateRule(rule.id)}>
                          <Copy className="mr-2 h-4 w-4" />
                          {t('automation.duplicate')}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSelectedRuleId(rule.id)}>
                          <History className="mr-2 h-4 w-4" />
                          {t('automation.executionHistory')}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          onClick={() => deleteRule(rule.id)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          {t('app.delete')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <h3 className="font-semibold text-lg leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-1">
                  {rule.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  When <span className="font-medium text-foreground">{t(`automation.triggers.${rule.trigger.type}`)}</span>, then perform <span className="font-medium text-foreground">{rule.actions.length} actions</span>.
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-border/50 text-xs text-muted-foreground">
                   <div className="flex items-center gap-1.5">
                     <Play className="h-3 w-3" />
                     {rule.executionCount} runs
                   </div>
                   <div className="flex items-center gap-1.5">
                     <Clock className="h-3 w-3" />
                     {rule.lastExecutedAt
                        ? formatDistanceToNow(new Date(rule.lastExecutedAt), { locale: dateLocale, addSuffix: true })
                        : t('automation.neverRun')}
                   </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Execution History Dialog */}
      <Dialog open={!!selectedRuleId} onOpenChange={() => setSelectedRuleId(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{t('automation.executionHistory')}</DialogTitle>
            <DialogDescription>
              Recent execution logs for this automation rule.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {logs.filter(log => log.ruleId === selectedRuleId).length === 0 ? (
               <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
                 <History className="h-10 w-10 opacity-20 mb-2" />
                 <p>{t('automation.noExecutions')}</p>
               </div>
            ) : (
              logs
                .filter(log => log.ruleId === selectedRuleId)
                .map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start gap-3 p-3 rounded-lg border border-border/60 bg-muted/20"
                  >
                    <div className={cn(
                      "mt-0.5 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0",
                      log.status === 'success' ? "bg-green-100 text-green-600" : 
                      log.status === 'failed' ? "bg-red-100 text-red-600" : 
                      "bg-yellow-100 text-yellow-600"
                    )}>
                      {log.status === 'success' ? <CheckCircle2 className="h-3.5 w-3.5" /> : 
                       log.status === 'failed' ? <AlertCircle className="h-3.5 w-3.5" /> : 
                       <Clock className="h-3.5 w-3.5" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                         <p className="text-sm font-medium">{log.triggerEvent}</p>
                         <Badge variant={log.status === 'success' ? 'outline' : 'destructive'} className="text-[10px] h-5">
                           {log.status}
                         </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(log.executedAt), { locale: dateLocale, addSuffix: true })}
                      </p>
                      {log.errorMessage && (
                        <p className="text-xs text-red-500 mt-2 bg-red-50 p-2 rounded border border-red-100">
                          {log.errorMessage}
                        </p>
                      )}
                    </div>
                  </div>
                ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
