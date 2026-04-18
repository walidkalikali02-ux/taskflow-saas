import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Calendar } from 'lucide-react';
import { useWorkspaceStore } from '@/stores';
import { format } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import type { Task } from '@/types';

export function TaskTable() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { getSortedTasks, updateTask } = useWorkspaceStore();
  const tasks = getSortedTasks();
  const dateLocale = i18n.language === 'ar' ? ar : enUS;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'done': return 'default';
      case 'in_progress': return 'secondary';
      case 'review': return 'outline';
      case 'archived': return 'secondary';
      default: return 'outline';
    }
  };

  const handleStatusChange = (task: Task, checked: boolean) => {
    updateTask(task.id, { 
      status: checked ? 'done' : 'todo',
      completedAt: checked ? new Date() : undefined
    });
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">{t('tasks.noTasks')}</p>
      </div>
    );
  }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox />
            </TableHead>
            <TableHead>{t('tasks.title_field')}</TableHead>
            <TableHead>{t('tasks.status')}</TableHead>
            <TableHead>{t('tasks.priority')}</TableHead>
            <TableHead>{t('tasks.assignee')}</TableHead>
            <TableHead>{t('tasks.dueDate')}</TableHead>
            <TableHead className="w-12"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TableRow 
              key={task.id}
              className="cursor-pointer hover:bg-accent/50"
              onClick={() => navigate(`/tasks/${task.id}`)}
            >
              <TableCell onClick={(e) => e.stopPropagation()}>
                <Checkbox 
                  checked={task.status === 'done'}
                  onCheckedChange={(checked) => handleStatusChange(task, checked as boolean)}
                />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{task.title}</span>
                  {task.tags.length > 0 && (
                    <div className="flex gap-1">
                      {task.tags.slice(0, 2).map((tag, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {task.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{task.tags.length - 2}
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={getStatusBadgeVariant(task.status)}>
                  {t(`tasks.statuses.${task.status}`)}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} />
                  <span className="capitalize">{t(`tasks.priorities.${task.priority}`)}</span>
                </div>
              </TableCell>
              <TableCell>
                {task.assigneeId ? (
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-xs">
                      {task.assigneeId.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                ) : (
                  <span className="text-muted-foreground text-sm">-</span>
                )}
              </TableCell>
              <TableCell>
                {task.dueDate ? (
                  <div className="flex items-center gap-1 text-sm">
                    <Calendar className="h-3 w-3" />
                    {format(new Date(task.dueDate), 'MMM d', { locale: dateLocale })}
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm">-</span>
                )}
              </TableCell>
              <TableCell onClick={(e) => e.stopPropagation()}>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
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
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
