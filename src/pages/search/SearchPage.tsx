import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { LucideIcon } from 'lucide-react';
import { Search, CheckSquare, Zap, ArrowRight, FileText } from 'lucide-react';
import { useWorkspaceStore, useAutomationStore } from '@/stores';

type ResultCardProps = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  type: string;
  badge?: ReactNode;
};

export function SearchPage() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { tasks } = useWorkspaceStore();
  const { rules } = useAutomationStore();

  const handleSearch = (value: string) => {
    if (value) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  };

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(query.toLowerCase()) ||
    task.description?.toLowerCase().includes(query.toLowerCase())
  );

  const filteredAutomations = rules.filter(rule =>
    rule.name.toLowerCase().includes(query.toLowerCase()) ||
    rule.description?.toLowerCase().includes(query.toLowerCase())
  );

  const hasResults = filteredTasks.length > 0 || filteredAutomations.length > 0;

  const ResultCard = ({ icon: Icon, title, subtitle, type, badge }: ResultCardProps) => (
    <Card className="group hover:border-primary/50 transition-all duration-200 cursor-pointer hover:shadow-sm">
      <CardContent className="p-4 flex items-center gap-4">
        <div className="p-2 bg-muted rounded-md group-hover:bg-primary/10 group-hover:text-primary transition-colors">
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-medium truncate">{title}</p>
            <Badge variant="outline" className="text-[10px] h-5 px-1.5 font-normal">
              {type}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground truncate">{subtitle}</p>
        </div>
        {badge && <div className="shrink-0">{badge}</div>}
        <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
      </CardContent>
    </Card>
  );
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('search.title')}</h1>
          <p className="text-muted-foreground mt-2">{t('search.placeholder')}</p>
        </div>
        
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            className="pl-12 h-12 text-lg shadow-sm"
            placeholder="Search tasks, automations, and more..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      {query ? (
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all" className="relative">
              {t('app.all')}
              {hasResults && (
                <Badge variant="secondary" className="ml-2 h-5 min-w-[1.25rem] px-1">
                  {filteredTasks.length + filteredAutomations.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="tasks">
              {t('navigation.tasks')}
              {filteredTasks.length > 0 && (
                <Badge variant="secondary" className="ml-2 h-5 min-w-[1.25rem] px-1">{filteredTasks.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="automations">
              {t('navigation.automations')}
              {filteredAutomations.length > 0 && (
                <Badge variant="secondary" className="ml-2 h-5 min-w-[1.25rem] px-1">{filteredAutomations.length}</Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-8 outline-none">
            {!hasResults && (
              <div className="text-center py-16">
                <div className="bg-muted/50 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium">{t('search.noResults')}</h3>
                <p className="text-muted-foreground mt-1">
                  We couldn't find anything matching "{query}"
                </p>
              </div>
            )}

            {filteredTasks.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider pl-1">
                  {t('navigation.tasks')}
                </h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredTasks.map((task) => (
                    <ResultCard
                      key={task.id}
                      icon={CheckSquare}
                      title={task.title}
                      subtitle={task.description || "No description"}
                      type={t('search.types.task')}
                      badge={<Badge variant="secondary">{t(`tasks.statuses.${task.status}`)}</Badge>}
                    />
                  ))}
                </div>
              </div>
            )}

            {filteredAutomations.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider pl-1">
                  {t('navigation.automations')}
                </h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredAutomations.map((automation) => (
                    <ResultCard
                      key={automation.id}
                      icon={Zap}
                      title={automation.name}
                      subtitle={automation.description || "No description"}
                      type={t('search.types.automation')}
                      badge={
                        <Badge variant={automation.enabled ? 'default' : 'secondary'} className={automation.enabled ? "bg-green-500 hover:bg-green-600" : ""}>
                          {automation.enabled ? 'Active' : 'Inactive'}
                        </Badge>
                      }
                    />
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="tasks" className="outline-none">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">No tasks found</div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredTasks.map((task) => (
                  <ResultCard
                    key={task.id}
                    icon={CheckSquare}
                    title={task.title}
                    subtitle={task.description || "No description"}
                    type={t('search.types.task')}
                    badge={<Badge variant="secondary">{t(`tasks.statuses.${task.status}`)}</Badge>}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="automations" className="outline-none">
            {filteredAutomations.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">No automations found</div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredAutomations.map((automation) => (
                  <ResultCard
                    key={automation.id}
                    icon={Zap}
                    title={automation.name}
                    subtitle={automation.description || "No description"}
                    type={t('search.types.automation')}
                    badge={
                      <Badge variant={automation.enabled ? 'default' : 'secondary'} className={automation.enabled ? "bg-green-500 hover:bg-green-600" : ""}>
                        {automation.enabled ? 'Active' : 'Inactive'}
                      </Badge>
                    }
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      ) : (
        <div className="py-12">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center space-y-2 p-6 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer" onClick={() => handleSearch('task')}>
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <CheckSquare className="h-6 w-6" />
              </div>
              <h3 className="font-medium">Find Tasks</h3>
              <p className="text-sm text-muted-foreground">Search for tasks by title or description</p>
            </div>
            <div className="text-center space-y-2 p-6 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer" onClick={() => handleSearch('automation')}>
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="font-medium">Browse Automations</h3>
              <p className="text-sm text-muted-foreground">Find automation rules and workflows</p>
            </div>
            <div className="text-center space-y-2 p-6 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer" onClick={() => handleSearch('doc')}>
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="font-medium">Search Documents</h3>
              <p className="text-sm text-muted-foreground">Locate files and attachments</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
