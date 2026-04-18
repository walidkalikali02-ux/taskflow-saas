import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Key, Plus, Copy, Trash2, Shield, Calendar, Activity, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

const initialApiKeys = [
  {
    id: '1',
    name: 'Production Server',
    keyPrefix: 'pk_live_',
    createdAt: new Date('2025-02-01T00:00:00.000Z'),
    lastUsed: new Date('2025-02-10T12:00:00.000Z'),
    scopes: ['read', 'write'],
    status: 'active'
  },
  {
    id: '2',
    name: 'Development Local',
    keyPrefix: 'pk_test_',
    createdAt: new Date('2025-01-27T00:00:00.000Z'),
    lastUsed: new Date('2025-02-09T10:00:00.000Z'),
    scopes: ['read'],
    status: 'active'
  }
];

export function ApiKeysPage() {
  const { t } = useTranslation();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [revokeDialogOpen, setRevokeDialogOpen] = useState(false);
  const [selectedKeyId, setSelectedKeyId] = useState<string | null>(null);
  
  const [apiKeys, setApiKeys] = useState(initialApiKeys);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('API Key copied to clipboard');
  };

  const handleRevoke = () => {
    if (selectedKeyId) {
      setApiKeys(apiKeys.filter(k => k.id !== selectedKeyId));
      setRevokeDialogOpen(false);
      setSelectedKeyId(null);
      toast.success('API Key revoked successfully');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('api.keys')}</h1>
          <p className="text-muted-foreground mt-1">{t('api.documentation')}</p>
        </div>
        <Button onClick={() => setCreateDialogOpen(true)} className="shadow-sm gap-2">
          <Plus className="h-4 w-4" />
          {t('api.createKey')}
        </Button>
      </div>

      <div className="grid gap-6">
        <Card className="border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle>Active API Keys</CardTitle>
            <CardDescription>
              Manage your API keys for accessing the platform programmatically. 
              Treat these keys like passwords and keep them secret.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {apiKeys.length === 0 ? (
              <div className="text-center py-16 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-dashed border-muted-foreground/30">
                  <Key className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <h3 className="text-lg font-medium">No API keys generated</h3>
                <p className="text-muted-foreground mt-2 max-w-sm mx-auto text-sm">
                  Create an API key to authenticate your requests to our API. You can scope keys to specific permissions.
                </p>
                <Button variant="outline" className="mt-6" onClick={() => setCreateDialogOpen(true)}>
                  Generate First Key
                </Button>
              </div>
            ) : (
              <div className="divide-y">
                {apiKeys.map((apiKey, index) => (
                  <div
                    key={apiKey.id}
                    className="flex flex-col lg:flex-row lg:items-center justify-between p-6 gap-6 hover:bg-muted/30 transition-colors animate-in slide-in-from-bottom-2 duration-500"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 bg-primary/10 rounded-xl mt-1 lg:mt-0">
                        <Shield className="h-5 w-5 text-primary" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-base">{apiKey.name}</p>
                          <Badge variant={apiKey.status === 'active' ? "default" : "secondary"} className="text-[10px] h-5 capitalize">
                            {apiKey.status}
                          </Badge>
                          {apiKey.scopes.map(scope => (
                            <Badge key={scope} variant="outline" className="text-[10px] h-5 text-muted-foreground">
                              {scope}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono bg-muted/50 px-2 py-1 rounded w-fit border border-border/50">
                          {apiKey.keyPrefix}••••••••••••••••
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-4 w-4 ml-2 hover:bg-transparent text-muted-foreground hover:text-foreground"
                            onClick={() => copyToClipboard('pk_live_example_key')}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Created {apiKey.createdAt.toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Activity className="h-3 w-3" />
                            Last used {apiKey.lastUsed?.toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 self-end lg:self-center">
                      <Button variant="outline" size="sm" className="h-9">
                        Roll Key
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-9 w-9 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => {
                          setSelectedKeyId(apiKey.id);
                          setRevokeDialogOpen(true);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{t('api.createKey')}</DialogTitle>
            <DialogDescription>
              Create a new API key to access the platform API.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="keyName">{t('api.keyName')}</Label>
              <Input id="keyName" placeholder="e.g. Production Server, CI/CD Pipeline" />
            </div>
            
            <div className="space-y-3">
              <Label>Permissions</Label>
              <div className="border rounded-lg divide-y">
                <div className="flex items-center justify-between p-3">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Read Access</Label>
                    <p className="text-xs text-muted-foreground">Can read data but cannot modify it</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-3">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Write Access</Label>
                    <p className="text-xs text-muted-foreground">Can create and update resources</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between p-3">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Delete Access</Label>
                    <p className="text-xs text-muted-foreground">Can delete resources (Dangerous)</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
              {t('app.cancel')}
            </Button>
            <Button onClick={() => setCreateDialogOpen(false)}>{t('api.createKey')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={revokeDialogOpen} onOpenChange={setRevokeDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Revoke API Key
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to revoke this API key? Any applications using it will immediately lose access.
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
             <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md border border-destructive/20">
               This action cannot be undone. You will need to generate a new key and update your applications.
             </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRevokeDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleRevoke}>
              Revoke Key
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
