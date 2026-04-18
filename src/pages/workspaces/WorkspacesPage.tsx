
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { 
  Plus, 
  FolderOpen, 
  Users, 
  MoreVertical,
  Calendar
} from 'lucide-react';
import { useAuthStore, useWorkspaceStore } from '@/stores';
import type { Workspace } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';

export function WorkspacesPage() {
  const { t, i18n } = useTranslation();
  const { currentOrganization, user } = useAuthStore();
  const { workspaces, addWorkspace, setCurrentWorkspace } = useWorkspaceStore();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newWorkspaceName, setNewWorkspaceName] = useState('');

  const dateLocale = i18n.language === 'ar' ? ar : enUS;

  const handleCreate = () => {
    if (newWorkspaceName.trim()) {
      const newWorkspace: Workspace = {
        id: `ws_${Date.now()}`,
        organizationId: currentOrganization?.id || '',
        name: newWorkspaceName,
        visibility: 'private',
        createdBy: user?.id || '',
        createdAt: new Date(),
      };
      addWorkspace(newWorkspace);
      setCurrentWorkspace(newWorkspace);
      setNewWorkspaceName('');
      setCreateDialogOpen(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{t('navigation.workspaces')}</h1>
          <p className="text-muted-foreground mt-1">
            Manage your organization's workspaces and projects.
          </p>
        </div>
        <Button onClick={() => setCreateDialogOpen(true)} className="shadow-sm">
          <Plus className="mr-2 h-4 w-4" />
          {t('workspace.create')}
        </Button>
      </div>

      {workspaces.length === 0 ? (
        <Card className="border-dashed border-2 bg-muted/30">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <FolderOpen className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{t('workspace.noWorkspaces')}</h3>
            <p className="text-muted-foreground max-w-sm mb-6">
              Create a workspace to organize your tasks, collaborate with your team, and track progress.
            </p>
            <Button onClick={() => setCreateDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              {t('workspace.create')}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workspaces.map((workspace) => (
            <Card key={workspace.id} className="group hover:shadow-md transition-all duration-200 border-border/60">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="p-2 bg-primary/10 rounded-md text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <FolderOpen className="h-5 w-5" />
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="pt-4">
                <h3 className="font-semibold text-lg leading-none tracking-tight mb-2 group-hover:text-primary transition-colors">
                  {workspace.name}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
                  {workspace.description || "No description provided."}
                </p>
                <div className="flex items-center gap-2 mt-4">
                  <Badge variant={workspace.visibility === 'public' ? 'secondary' : 'outline'} className="text-xs font-normal">
                    {workspace.visibility}
                  </Badge>
                  <span className="text-xs text-muted-foreground ml-auto flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDistanceToNow(new Date(workspace.createdAt), { addSuffix: true, locale: dateLocale })}
                  </span>
                </div>
              </CardContent>
              <CardFooter className="pt-0 border-t bg-muted/20 mt-4 px-6 py-3 flex items-center justify-between text-xs text-muted-foreground">
                 <div className="flex items-center gap-2">
                    <Users className="h-3 w-3" />
                    <span>5 members</span>
                 </div>
                 <Button variant="link" size="sm" className="h-auto p-0 text-xs">
                   View Details
                 </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('workspace.create')}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Workspace Name
              </label>
              <Input
                value={newWorkspaceName}
                onChange={(e) => setNewWorkspaceName(e.target.value)}
                placeholder="e.g. Marketing Campaign, Product Launch"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={!newWorkspaceName.trim()}>
              Create Workspace
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
