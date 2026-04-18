import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft, Plus, Play, Save, Zap, Settings, GitBranch } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AutomationBuilderPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [activeStep, setActiveStep] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background flex flex-col animate-in fade-in duration-500">
      {/* Header */}
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/automations')} className="rounded-full">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-semibold">
                {isEditing ? t('automation.edit') : t('automation.create')}
              </h1>
              <p className="text-xs text-muted-foreground">
                {isEditing ? 'Last saved 2 mins ago' : 'Draft'}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => {}}>
              <Play className="mr-2 h-4 w-4" />
              {t('automation.test')}
            </Button>
            <Button size="sm" onClick={() => navigate('/automations')}>
              <Save className="mr-2 h-4 w-4" />
              {t('app.save')}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Canvas */}
      <div className="flex-1 overflow-y-auto p-8 bg-muted/30 relative">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="max-w-2xl mx-auto space-y-8 relative z-0">
          
          {/* Basic Info */}
          <Card className="border-border/60 shadow-sm backdrop-blur-sm bg-background/80">
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <Settings className="h-4 w-4 text-muted-foreground" />
                {t('automation.details')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-xs text-muted-foreground uppercase tracking-wider">{t('automation.name')}</Label>
                <Input placeholder="Enter automation name" className="mt-1.5 font-medium" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground uppercase tracking-wider">{t('automation.description')}</Label>
                <Textarea placeholder="Describe what this automation does" className="mt-1.5 resize-none min-h-[80px]" />
              </div>
            </CardContent>
          </Card>

          {/* Visual Flow */}
          <div className="relative space-y-6">
            <div className="absolute left-8 top-6 bottom-6 w-0.5 bg-border -z-10" />

            {/* Trigger */}
            <div className="relative group">
              <div className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 bg-background border-2 rounded-full p-2 z-10 transition-all duration-300 shadow-sm",
                activeStep === 'trigger' ? "border-amber-500 scale-110" : "group-hover:border-amber-500/50"
              )}>
                <Zap className={cn("h-4 w-4", activeStep === 'trigger' ? "text-amber-500" : "text-muted-foreground group-hover:text-amber-500")} />
              </div>
              <Card 
                className={cn(
                  "ml-16 transition-all duration-300 cursor-pointer border-l-4",
                  activeStep === 'trigger' 
                    ? "border-amber-500 shadow-md ring-1 ring-amber-500/20" 
                    : "border-l-transparent hover:border-l-amber-500/50 hover:shadow-sm"
                )}
                onClick={() => setActiveStep('trigger')}
              >
                <CardHeader className="py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm font-medium">{t('automation.trigger')}</CardTitle>
                      <CardDescription className="text-xs mt-1">When something happens...</CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-none">Required</Badge>
                  </div>
                </CardHeader>
              </Card>
            </div>

            {/* Conditions */}
            <div className="relative group">
              <div className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 bg-background border-2 rounded-full p-2 z-10 transition-all duration-300 shadow-sm",
                activeStep === 'conditions' ? "border-blue-500 scale-110" : "group-hover:border-blue-500/50"
              )}>
                <GitBranch className={cn("h-4 w-4", activeStep === 'conditions' ? "text-blue-500" : "text-muted-foreground group-hover:text-blue-500")} />
              </div>
              <Card 
                className={cn(
                  "ml-16 transition-all duration-300 cursor-pointer border-l-4",
                  activeStep === 'conditions' 
                    ? "border-blue-500 shadow-md ring-1 ring-blue-500/20" 
                    : "border-l-transparent hover:border-l-blue-500/50 hover:shadow-sm"
                )}
                onClick={() => setActiveStep('conditions')}
              >
                <CardHeader className="py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm font-medium">{t('automation.conditions')}</CardTitle>
                      <CardDescription className="text-xs mt-1">Check if criteria are met...</CardDescription>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-blue-500">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            </div>

            {/* Actions */}
            <div className="relative group">
              <div className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 bg-background border-2 rounded-full p-2 z-10 transition-all duration-300 shadow-sm",
                activeStep === 'actions' ? "border-green-500 scale-110" : "group-hover:border-green-500/50"
              )}>
                <Play className={cn("h-4 w-4", activeStep === 'actions' ? "text-green-500" : "text-muted-foreground group-hover:text-green-500")} />
              </div>
              <Card 
                className={cn(
                  "ml-16 transition-all duration-300 cursor-pointer border-l-4",
                  activeStep === 'actions' 
                    ? "border-green-500 shadow-md ring-1 ring-green-500/20" 
                    : "border-l-transparent hover:border-l-green-500/50 hover:shadow-sm"
                )}
                onClick={() => setActiveStep('actions')}
              >
                <CardHeader className="py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm font-medium">{t('automation.actions')}</CardTitle>
                      <CardDescription className="text-xs mt-1">Then do this...</CardDescription>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-green-500">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            </div>

          </div>
        </div>
      </div>

        {/* Right Sidebar - Configuration */}
        <div className="w-80 border-l bg-card p-6 overflow-y-auto">
          <div className="flex items-center gap-2 mb-6 text-muted-foreground">
            <Settings className="h-4 w-4" />
            <span className="text-sm font-medium">Configuration</span>
          </div>

          {activeStep === 'trigger' ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div>
                <Label>Trigger Event</Label>
                <Select>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select trigger" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(t('automation.triggers', { returnObjects: true })).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label as string}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground mt-2">
                  The event that starts this automation workflow.
                </p>
              </div>
            </div>
          ) : activeStep === 'conditions' ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
               <div className="text-center py-8 border rounded-lg border-dashed">
                <GitBranch className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">No conditions added yet</p>
                <Button variant="outline" size="sm" className="mt-4">
                  Add Condition
                </Button>
               </div>
            </div>
          ) : activeStep === 'actions' ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="text-center py-8 border rounded-lg border-dashed">
                <Play className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">No actions added yet</p>
                <Button variant="outline" size="sm" className="mt-4">
                  Add Action
                </Button>
               </div>
            </div>
          ) : (
             <div className="space-y-6">
               <div>
                <Label>Category</Label>
                <Select>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="notifications">Notifications</SelectItem>
                    <SelectItem value="task_management">Task Management</SelectItem>
                    <SelectItem value="escalation">Escalation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Priority</Label>
                <Select defaultValue="0">
                  <SelectTrigger className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Normal</SelectItem>
                    <SelectItem value="1">High</SelectItem>
                    <SelectItem value="-1">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
