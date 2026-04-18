import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, X, Calendar, Flag } from 'lucide-react';
import { إنشاء_مهمة } from '@/utils/taskUtils';
import type { TaskStatus, TaskPriority } from '@/types';

export function QuickCreateTask() {
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleCreate = () => {
    if (!title.trim()) return;

    const newTask = إنشاء_مهمة({
      title: title.trim(),
      status,
      priority,
      dueDate: dueDate ? new Date(dueDate) : undefined,
      tags,
    });

    if (newTask) {
      // Reset form
      setTitle('');
      setStatus('todo');
      setPriority('medium');
      setDueDate('');
      setTags([]);
      setNewTag('');
      setIsExpanded(false);
    }
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleCreate();
    }
  };

  return (
    <div className="bg-card border rounded-lg p-4">
      {!isExpanded ? (
        <div className="flex items-center gap-2">
          <Plus className="h-5 w-5 text-muted-foreground" />
          <Input
            placeholder={t('tasks.create') + '...'}
            className="border-0 bg-transparent focus-visible:ring-0"
            onFocus={() => setIsExpanded(true)}
          />
        </div>
      ) : (
        <div className="space-y-4">
          <Input
            placeholder={t('tasks.title_field')}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            className="text-lg font-medium"
          />

          <div className="flex flex-wrap gap-2">
            {/* Status Select */}
            <Select value={status} onValueChange={(v) => setStatus(v as TaskStatus)}>
              <SelectTrigger className="w-auto">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(['todo', 'in_progress', 'review', 'done', 'archived'] as TaskStatus[]).map((s) => (
                  <SelectItem key={s} value={s}>
                    {t(`tasks.statuses.${s}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Priority Select */}
            <Select value={priority} onValueChange={(v) => setPriority(v as TaskPriority)}>
              <SelectTrigger className="w-auto">
                <Flag className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(['low', 'medium', 'high', 'urgent'] as TaskPriority[]).map((p) => (
                  <SelectItem key={p} value={p}>
                    {t(`tasks.priorities.${p}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Due Date */}
            <div className="flex items-center gap-2 border rounded-md px-3 py-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <Input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="border-0 p-0 h-auto focus-visible:ring-0"
              />
            </div>
          </div>

          {/* Tags */}
          <div className="flex items-center gap-2">
            <Input
              placeholder={t('tasks.addTag')}
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTag();
                }
              }}
              className="w-32"
            />
            <Button type="button" variant="outline" size="sm" onClick={addTag}>
              <Plus className="h-4 w-4" />
            </Button>
            <div className="flex gap-1">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                  {tag}
                  <button onClick={() => removeTag(tag)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setIsExpanded(false)}>
              {t('app.cancel')}
            </Button>
            <Button onClick={handleCreate} disabled={!title.trim()}>
              <Plus className="mr-2 h-4 w-4" />
              {t('tasks.create')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
