
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Plus,
  Search,
  List,
  Calendar,
  Download,
  Upload,
  SlidersHorizontal,
  LayoutGrid
} from 'lucide-react';
import { useWorkspaceStore } from '@/stores';
import type { ViewType } from '@/types';
import { TaskTable } from '@/components/tasks/TaskTable';
import { TaskKanban } from '@/components/tasks/TaskKanban';
import { TaskCalendar } from '@/components/tasks/TaskCalendar';
import { CreateTaskDialog } from '@/components/tasks/CreateTaskDialog';
import { QuickCreateTask } from '@/components/tasks/QuickCreateTask';

export function TasksPage() {
  const { t } = useTranslation();
  const { tasks, currentView, setCurrentView, filters, setFilters } = useWorkspaceStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setFilters({ ...filters, search: value });
  };

  const handleViewChange = (view: string) => {
    setCurrentView(view as ViewType);
  };

  const statusCounts = {
    todo: tasks.filter(t => t.status === 'todo').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    review: tasks.filter(t => t.status === 'review').length,
    done: tasks.filter(t => t.status === 'done').length,
    archived: tasks.filter(t => t.status === 'archived').length,
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{t('tasks.title')}</h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <span className="font-medium text-foreground">{tasks.length}</span> {t('tasks.title').toLowerCase()}
            <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
            <span className="font-medium text-foreground">{statusCounts.done}</span> completed
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="hidden sm:flex h-9" onClick={() => {}}>
            <Upload className="mr-2 h-4 w-4 text-muted-foreground" />
            {t('tasks.import')}
          </Button>
          <Button variant="outline" size="sm" className="hidden sm:flex h-9" onClick={() => {}}>
            <Download className="mr-2 h-4 w-4 text-muted-foreground" />
            {t('tasks.export')}
          </Button>
          <Button onClick={() => setCreateDialogOpen(true)} className="h-9 shadow-sm">
            <Plus className="mr-2 h-4 w-4" />
            {t('tasks.create')}
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex items-center flex-1 gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:max-w-xs group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              placeholder={t('common.search')}
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-9 bg-background/50 border-muted-foreground/20 focus:bg-background transition-all"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="h-10 w-10 border-muted-foreground/20 bg-background/50 hover:bg-background">
                <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Filter by Priority</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked={filters.priority?.includes('high')}>
                High Priority
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={filters.priority?.includes('medium')}>
                Medium Priority
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={filters.priority?.includes('low')}>
                Low Priority
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end bg-muted/30 p-1 rounded-lg border border-border/50">
          <Tabs value={currentView} onValueChange={handleViewChange} className="w-full md:w-auto">
            <TabsList className="bg-transparent h-9 p-0 gap-1 w-full md:w-auto">
              <TabsTrigger 
                value="table" 
                className="data-[state=active]:bg-background data-[state=active]:shadow-sm h-full px-3 transition-all"
              >
                <List className="mr-2 h-4 w-4" />
                {t('tasks.views.list')}
              </TabsTrigger>
              <TabsTrigger 
                value="kanban"
                className="data-[state=active]:bg-background data-[state=active]:shadow-sm h-full px-3 transition-all"
              >
                <LayoutGrid className="mr-2 h-4 w-4" />
                {t('tasks.views.kanban')}
              </TabsTrigger>
              <TabsTrigger 
                value="calendar"
                className="data-[state=active]:bg-background data-[state=active]:shadow-sm h-full px-3 transition-all"
              >
                <Calendar className="mr-2 h-4 w-4" />
                {t('tasks.views.calendar')}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Quick Create Task */}
      <div className="mb-6">
         <QuickCreateTask />
      </div>

      {/* Content */}
      <div className="min-h-[500px] rounded-xl border border-border/50 bg-background/50 shadow-sm backdrop-blur-sm overflow-hidden relative">
        {currentView === 'table' && (
          <div className="p-0">
            <TaskTable />
          </div>
        )}
        {currentView === 'kanban' && (
          <div className="p-4 h-full overflow-x-auto">
            <TaskKanban />
          </div>
        )}
        {currentView === 'calendar' && (
          <div className="p-4">
            <TaskCalendar />
          </div>
        )}
      </div>

      <CreateTaskDialog 
        open={createDialogOpen} 
        onOpenChange={setCreateDialogOpen} 
      />
    </div>
  );
}
