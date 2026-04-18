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
import { Webhook, Plus, ExternalLink, RefreshCw, Activity } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export function WebhooksPage() {
  const { t } = useTranslation();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [webhooks] = useState([
    { id: '1', url: 'https://example.com/webhook', events: ['task.created', 'task.updated'], active: true, lastDelivery: 'Success' }
  ]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('api.webhooks')}</h1>
          <p className="text-muted-foreground mt-1">{t('api.outgoing')}</p>
        </div>
        <Button onClick={() => setCreateDialogOpen(true)} className="shadow-sm">
          <Plus className="mr-2 h-4 w-4" />
          {t('api.webhooks')}
        </Button>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Configured Webhooks</CardTitle>
            <CardDescription>
              Receive real-time updates when specific events occur in your organization.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {webhooks.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Webhook className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium">No webhooks configured</h3>
                <p className="text-muted-foreground mt-1 max-w-sm mx-auto">
                  Set up webhooks to receive real-time notifications for system events.
                </p>
                <Button variant="outline" className="mt-4" onClick={() => setCreateDialogOpen(true)}>
                  Add Webhook
                </Button>
              </div>
            ) : (
              <div className="divide-y">
                {webhooks.map((webhook) => (
                  <div
                    key={webhook.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-6 gap-4 hover:bg-muted/50 transition-colors group"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg mt-1 sm:mt-0 ${webhook.active ? 'bg-primary/10' : 'bg-muted'}`}>
                        <Webhook className={`h-5 w-5 ${webhook.active ? 'text-primary' : 'text-muted-foreground'}`} />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium truncate max-w-[200px] sm:max-w-md">{webhook.url}</p>
                          <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {webhook.events.map((event) => (
                            <Badge key={event} variant="outline" className="text-[10px] h-5 font-normal">
                              {event}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
                           <Activity className="h-3 w-3" />
                           Last delivery: <span className="text-green-600 font-medium">{webhook.lastDelivery}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 self-end sm:self-center">
                      <div className="flex items-center gap-2">
                        <Switch checked={webhook.active} />
                        <Label className="text-sm text-muted-foreground sr-only">Active</Label>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <RefreshCw className="h-4 w-4" />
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('api.webhooks')}</DialogTitle>
            <DialogDescription>
              Configure a new endpoint to receive event notifications.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">{t('api.webhookUrl')}</Label>
              <Input placeholder="https://api.yourdomain.com/webhooks" />
            </div>
            <div className="space-y-2">
              <Label>Events to Subscribe</Label>
              <div className="grid grid-cols-2 gap-2">
                {['task.created', 'task.updated', 'task.deleted', 'comment.created'].map((event) => (
                  <div key={event} className="flex items-center space-x-2 border p-2 rounded-md hover:bg-muted/50 transition-colors">
                    <Switch id={event} />
                    <Label htmlFor={event} className="text-xs cursor-pointer flex-1">{event}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
              {t('app.cancel')}
            </Button>
            <Button onClick={() => setCreateDialogOpen(false)}>{t('app.create')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
