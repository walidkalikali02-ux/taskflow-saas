import { useTranslation } from 'react-i18next';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft, Calendar, Tag, MessageSquare, Paperclip, CheckCircle2, Clock, AlertCircle, MoreHorizontal, Flag, History } from 'lucide-react';
import { useWorkspaceStore } from '@/stores';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import type { TaskPriority, TaskStatus } from '@/types';

export function TaskDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, updateTask } = useWorkspaceStore();
  const task = getTaskById(id || '');
  const [comment, setComment] = useState('');

  if (!task) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="p-4 bg-muted rounded-full">
          <AlertCircle className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-xl font-semibold">{t('errors.notFound')}</h2>
          <p className="text-muted-foreground">The task you are looking for does not exist or has been deleted.</p>
        </div>
        <Button onClick={() => navigate('/tasks')} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t('app.back')}
        </Button>
      </div>
    );
  }

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'done': return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'in_progress': return <Clock className="h-4 w-4 text-blue-500" />;
      default: return <div className="h-2 w-2 rounded-full bg-muted-foreground" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500 pb-10">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/tasks')} className="mt-1">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <span className="font-medium text-primary">TASK-{task.id.slice(0, 4)}</span>
                <span>•</span>
                <span>Created {new Date(task.createdAt).toLocaleDateString()}</span>
              </div>
              <Input 
                defaultValue={task.title}
                className="text-3xl font-bold border-none bg-transparent px-0 h-auto focus-visible:ring-0 p-0 shadow-none placeholder:text-muted-foreground/50"
                placeholder="Task title"
                onChange={(e) => updateTask(task.id, { title: e.target.value })}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Paperclip className="h-4 w-4 mr-2" />
                Attach
              </Button>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-muted-foreground" />
              <h3 className="text-lg font-semibold">{t('tasks.description')}</h3>
            </div>
            <Card className="border-muted bg-muted/10 shadow-none">
              <CardContent className="p-4">
                <Textarea 
                  defaultValue={task.description}
                  rows={8}
                  className="bg-transparent border-none resize-none focus-visible:ring-0 p-0 text-base"
                  placeholder="Add a more detailed description..."
                  onChange={(e) => updateTask(task.id, { description: e.target.value })}
                />
              </CardContent>
            </Card>
          </div>

          <Separator />

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold">Activity</h3>
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-[120px] h-8">
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Activity</SelectItem>
                  <SelectItem value="comments">Comments</SelectItem>
                  <SelectItem value="history">History</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <Textarea 
                    placeholder="Leave a comment..." 
                    className="min-h-[100px]"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm">Cancel</Button>
                    <Button size="sm" disabled={!comment.trim()}>Comment</Button>
                  </div>
                </div>
              </div>

              {/* Mock Comments */}
              <div className="space-y-6 pl-12 relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-muted" />
                
                {[1, 2].map((i) => (
                  <div key={i} className="relative group">
                    <div className="absolute -left-[39px] top-0 p-1 bg-background border rounded-full">
                      <MessageSquare className="h-3 w-3 text-muted-foreground" />
                    </div>
                    <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm">John Doe</span>
                          <span className="text-xs text-muted-foreground">2 hours ago</span>
                        </div>
                      </div>
                      <p className="text-sm">This is a mock comment to demonstrate the layout. The task looks good!</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">{t('tasks.status')}</Label>
                <Select 
                  defaultValue={task.status}
                  onValueChange={(value) => updateTask(task.id, { status: value as TaskStatus })}
                >
                  <SelectTrigger className="w-full">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(task.status)}
                      <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {['todo', 'in_progress', 'review', 'done', 'archived'].map((status) => (
                      <SelectItem key={status} value={status}>
                        {t(`tasks.statuses.${status}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">{t('tasks.priority')}</Label>
                <Select 
                  defaultValue={task.priority}
                  onValueChange={(value) => updateTask(task.id, { priority: value as TaskPriority })}
                >
                  <SelectTrigger className="w-full">
                    <div className="flex items-center gap-2">
                      <Flag className={cn("h-4 w-4", 
                        task.priority === 'high' ? "text-red-500" : 
                        task.priority === 'medium' ? "text-amber-500" : "text-blue-500"
                      )} />
                      <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {['low', 'medium', 'high', 'urgent'].map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {t(`tasks.priorities.${priority}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">{t('tasks.assignee')}</Label>
                <Button variant="outline" className="w-full justify-start font-normal h-10">
                  <Avatar className="h-5 w-5 mr-2">
                    <AvatarFallback className="text-[10px]">JD</AvatarFallback>
                  </Avatar>
                  <span>{task.assigneeId || 'Unassigned'}</span>
                </Button>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">{t('tasks.dueDate')}</Label>
                <Button variant="outline" className={cn("w-full justify-start font-normal h-10", !task.dueDate && "text-muted-foreground")}>
                  <Calendar className="h-4 w-4 mr-2" />
                <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'Set due date'}</span>
                </Button>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-xs text-muted-foreground">{t('tasks.tags')}</Label>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Tag className="h-3 w-3" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {task.tags.map((tag, i) => (
                    <Badge key={i} variant="secondary" className="px-2 py-1">{tag}</Badge>
                  ))}
                  <Button variant="outline" size="sm" className="h-6 text-xs border-dashed">
                    + Add
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted/30 border-none shadow-none">
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Created</span>
                <span>{new Date(task.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Updated</span>
                <span>Just now</span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>ID</span>
                <span className="font-mono">{task.id}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
