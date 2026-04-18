import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Calendar, MoreHorizontal, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useWorkspaceStore } from '@/stores';
import { format } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import type { TaskStatus, Task } from '@/types';

const columns: TaskStatus[] = ['todo', 'in_progress', 'review', 'done', 'archived'];

export function TaskKanban() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { tasks, updateTask } = useWorkspaceStore();
  const dateLocale = i18n.language === 'ar' ? ar : enUS;

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(task => task.status === status);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      updateTask(taskId, { 
        status,
        completedAt: status === 'done' ? new Date() : undefined
      });
    }
  };

  const renderTaskCard = (task: Task) => (
    <Card
      key={task.id}
      draggable
      onDragStart={(e) => handleDragStart(e, task.id)}
      className="cursor-move hover:shadow-md transition-shadow"
      onClick={() => navigate(`/tasks/${task.id}`)}
    >
      <CardContent className="p-3">
        <div className="flex items-start justify-between mb-2">
          <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)} mt-1`} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => navigate(`/tasks/${task.id}`)}>
                {t('app.edit')}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => {}}>
                {t('tasks.duplicate')}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => {}} className="text-destructive">
                {t('tasks.delete')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <p className="font-medium text-sm mb-2">{task.title}</p>
        
        {task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {task.tags.map((tag, i) => (
              <Badge key={i} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            {task.dueDate && (
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {format(new Date(task.dueDate), 'MMM d', { locale: dateLocale })}
              </span>
            )}
          </div>
          {task.assigneeId && (
            <Avatar className="h-5 w-5">
              <AvatarFallback className="text-[10px]">
                {task.assigneeId.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {columns.map((status) => {
        const columnTasks = getTasksByStatus(status);
        return (
          <div
            key={status}
            className="flex-shrink-0 w-80"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, status)}
          >
            <Card className="h-full">
              <CardHeader className="p-3 pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{t(`tasks.statuses.${status}`)}</span>
                    <Badge variant="secondary" className="text-xs">
                      {columnTasks.length}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-3 pt-0">
                <ScrollArea className="h-[500px]">
                  <div className="space-y-2">
                    {columnTasks.map(renderTaskCard)}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
