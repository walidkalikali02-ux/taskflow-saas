import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { 
  Puzzle, 
  MessageSquare, 
  Github, 
  Gitlab, 
  Calendar, 
  Zap,
  Check,
  ExternalLink,
  Search,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const integrations = [
  { id: 'slack', name: 'Slack', description: 'Send notifications to Slack channels', icon: MessageSquare, category: 'communication', connected: false, popular: true },
  { id: 'github', name: 'GitHub', description: 'Link PRs and issues to tasks', icon: Github, category: 'development', connected: false, popular: true },
  { id: 'gitlab', name: 'GitLab', description: 'Sync merge requests with tasks', icon: Gitlab, category: 'development', connected: false },
  { id: 'google', name: 'Google Calendar', description: 'Sync with Google Calendar', icon: Calendar, category: 'productivity', connected: false },
  { id: 'zapier', name: 'Zapier', description: 'Connect with 5000+ apps', icon: Zap, category: 'productivity', connected: false, popular: true },
];

export function IntegrationsPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredIntegrations = integrations.filter(integration => {
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          integration.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeTab === 'all' || integration.category === activeTab;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('integrations.title')}</h1>
          <p className="text-muted-foreground mt-2">{t('integrations.marketplace')}</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search integrations..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">{t('app.all')}</TabsTrigger>
          <TabsTrigger value="communication">{t('integrations.categories.communication')}</TabsTrigger>
          <TabsTrigger value="development">{t('integrations.categories.development')}</TabsTrigger>
          <TabsTrigger value="productivity">{t('integrations.categories.productivity')}</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filteredIntegrations.length === 0 ? (
            <div className="text-center py-12">
              <div className="bg-muted/50 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-4">
                <Puzzle className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium">No integrations found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredIntegrations.map((integration) => (
                <Card key={integration.id} className="group hover:shadow-lg transition-all duration-200 border-border hover:border-primary/50">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={cn("p-3 rounded-lg transition-colors", integration.connected ? "bg-green-100 dark:bg-green-900/20" : "bg-primary/10 group-hover:bg-primary/20")}>
                        <integration.icon className={cn("h-6 w-6", integration.connected ? "text-green-600 dark:text-green-400" : "text-primary")} />
                      </div>
                      {integration.connected ? (
                        <Badge variant="default" className="bg-green-500 hover:bg-green-600">
                          <Check className="h-3 w-3 mr-1" />
                          {t('integrations.connected')}
                        </Badge>
                      ) : integration.popular && (
                        <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400">
                          Popular
                        </Badge>
                      )}
                    </div>
                    
                    <h3 className="font-semibold text-lg">{integration.name}</h3>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2 h-10">
                      {integration.description}
                    </p>
                    
                    <div className="mt-6 flex items-center gap-2">
                      <Button 
                        variant={integration.connected ? 'outline' : 'default'} 
                        className="w-full group/btn"
                      >
                        {integration.connected ? (
                          <>
                            {t('integrations.configure')}
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </>
                        ) : (
                          <>
                            {t('integrations.connect')}
                            <ArrowRight className="ml-2 h-4 w-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-200" />
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
