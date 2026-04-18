import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Check, Trash2, Bell, Settings, Mail, MessageSquare, Info, Clock } from 'lucide-react';
import { useNotificationStore } from '@/stores';
import { formatDistanceToNow } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import type { Locale } from 'date-fns';
import type { Notification } from '@/types';
import type { TFunction } from 'i18next';

type NotificationListProps = {
  items: Notification[];
  dateLocale: Locale;
  t: TFunction;
  markAsRead: (id: string) => void;
  deleteNotification: (id: string) => void;
};

const NotificationList = ({
  items,
  dateLocale,
  t,
  markAsRead,
  deleteNotification
}: NotificationListProps) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="bg-muted/50 rounded-full p-4 mb-4">
          <Bell className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium">{t('notifications.noNotifications')}</h3>
        <p className="text-muted-foreground max-w-sm mt-1">
          You're all caught up! Check back later for new updates.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((notification) => (
        <div
          key={notification.id}
          className={cn(
            "group flex items-start gap-4 p-4 rounded-lg border transition-all duration-200",
            !notification.readAt ? "bg-primary/5 border-primary/20 shadow-sm" : "bg-card border-border hover:border-primary/20 hover:shadow-sm"
          )}
        >
          <div className={cn(
            "p-2 rounded-full shrink-0",
            !notification.readAt ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
          )}>
            <Info className="h-5 w-5" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <p className={cn("font-medium text-sm", !notification.readAt && "text-primary")}>
                {notification.title}
              </p>
              <span className="text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {formatDistanceToNow(new Date(notification.createdAt), {
                  addSuffix: true,
                  locale: dateLocale
                })}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {notification.body}
            </p>
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {!notification.readAt && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-primary"
                onClick={() => markAsRead(notification.id)}
                title="Mark as read"
              >
                <Check className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
              onClick={() => deleteNotification(notification.id)}
              title="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export function NotificationsPage() {
  const { t, i18n } = useTranslation();
  const { notifications, markAsRead, markAllAsRead, deleteNotification } = useNotificationStore();
  const [showSettings, setShowSettings] = useState(false);
  const dateLocale = i18n.language === 'ar' ? ar : enUS;

  const unreadNotifications = notifications.filter(n => !n.readAt);
  const readNotifications = notifications.filter(n => n.readAt);


  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('notifications.title')}</h1>
          <p className="text-muted-foreground mt-2">
            Manage your notifications and stay updated.
          </p>
        </div>
        <div className="flex gap-2">
          {unreadNotifications.length > 0 && (
            <Button variant="outline" onClick={markAllAsRead} className="gap-2">
              <Check className="h-4 w-4" />
              {t('notifications.markAllRead')}
            </Button>
          )}
          <Button variant="outline" onClick={() => setShowSettings(true)} className="gap-2">
            <Settings className="h-4 w-4" />
            {t('notifications.settings')}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all" className="relative">
            {t('app.all')}
            {unreadNotifications.length > 0 && (
              <Badge variant="secondary" className="ml-2 h-5 min-w-[1.25rem] px-1">
                {unreadNotifications.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="unread">{t('notifications.unread')}</TabsTrigger>
          <TabsTrigger value="read">{t('notifications.read')}</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="outline-none">
          <Card className="border-none shadow-none bg-transparent">
            <CardContent className="p-0">
              <NotificationList
                items={notifications}
                dateLocale={dateLocale}
                t={t}
                markAsRead={markAsRead}
                deleteNotification={deleteNotification}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="unread" className="outline-none">
          <Card className="border-none shadow-none bg-transparent">
            <CardContent className="p-0">
              <NotificationList
                items={unreadNotifications}
                dateLocale={dateLocale}
                t={t}
                markAsRead={markAsRead}
                deleteNotification={deleteNotification}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="read" className="outline-none">
          <Card className="border-none shadow-none bg-transparent">
            <CardContent className="p-0">
              <NotificationList
                items={readNotifications}
                dateLocale={dateLocale}
                t={t}
                markAsRead={markAsRead}
                deleteNotification={deleteNotification}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('notifications.settings')}</DialogTitle>
            <DialogDescription>
              Choose how you want to be notified.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="flex items-center justify-between space-x-2">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <Label className="text-base">Email Notifications</Label>
                </div>
                <p className="text-sm text-muted-foreground">
                  Receive a daily digest of your unread notifications.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between space-x-2">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-muted-foreground" />
                  <Label className="text-base">Push Notifications</Label>
                </div>
                <p className="text-sm text-muted-foreground">
                  Receive real-time updates on your desktop.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between space-x-2">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  <Label className="text-base">Slack Notifications</Label>
                </div>
                <p className="text-sm text-muted-foreground">
                  Forward important alerts to your Slack workspace.
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
