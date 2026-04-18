import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuthStore } from '@/stores';
import { useTheme } from '@/hooks/useTheme';
import { User, Bell, Shield, Moon, Sun, Upload, Trash2, Key, Palette, Laptop, Globe, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SettingsPage() {
  const { t, i18n } = useTranslation();
  const { user, updateUser } = useAuthStore();
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('profile');

  const languages = [
    { value: 'en', label: 'English' },
    { value: 'ar', label: 'العربية' }
  ];

  const timezones = [
    { value: 'UTC', label: 'UTC' },
    { value: 'America/New_York', label: 'Eastern Time' },
    { value: 'America/Chicago', label: 'Central Time' },
    { value: 'America/Denver', label: 'Mountain Time' },
    { value: 'America/Los_Angeles', label: 'Pacific Time' },
    { value: 'Europe/London', label: 'London' },
    { value: 'Europe/Paris', label: 'Paris' },
    { value: 'Asia/Dubai', label: 'Dubai' },
    { value: 'Asia/Tokyo', label: 'Tokyo' }
  ];

  const handleLanguageChange = (value: string) => {
    i18n.changeLanguage(value);
    updateUser({ preferredLanguage: value as 'en' | 'ar' });
  };

  const navItems = [
    { id: 'profile', label: t('settings.profile'), icon: User },
    { id: 'account', label: t('settings.account'), icon: Palette },
    { id: 'notifications', label: t('settings.notifications'), icon: Bell },
    { id: 'security', label: t('settings.security'), icon: Shield },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between border-b pb-4 sticky top-0 bg-background/95 backdrop-blur z-10 pt-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t('settings.title')}</h1>
          <p className="text-muted-foreground text-sm">{t('settings.profile')}</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Navigation */}
        <aside className="md:w-64 flex-shrink-0">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  activeSection === item.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content Area */}
        <div className="flex-1 space-y-6 max-w-2xl">
          {activeSection === 'profile' && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <Card>
                <CardHeader>
                  <CardTitle>{t('settings.profile')}</CardTitle>
                  <CardDescription>Update your personal information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-6">
                    <Avatar className="h-20 w-20 ring-2 ring-border">
                      <AvatarImage src={user?.avatarUrl} />
                      <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                        {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Photo
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        JPG, PNG or GIF. Max size 2MB.
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>{t('auth.firstName')}</Label>
                      <Input defaultValue={user?.firstName} />
                    </div>
                    <div className="space-y-2">
                      <Label>{t('auth.lastName')}</Label>
                      <Input defaultValue={user?.lastName} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>{t('auth.email')}</Label>
                    <div className="relative">
                       <Input defaultValue={user?.email} disabled className="pl-9" />
                       <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Bio</Label>
                    <Input placeholder="Tell us about yourself" />
                  </div>

                  <div className="flex justify-end">
                    <Button>{t('app.save')}</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === 'account' && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <Card>
                <CardHeader>
                  <CardTitle>{t('settings.appearance')}</CardTitle>
                  <CardDescription>Customize your interface preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <Label>{t('settings.theme')}</Label>
                    <div className="grid grid-cols-3 gap-4">
                      <button
                        onClick={() => setTheme('light')}
                        className={cn(
                          "flex flex-col items-center justify-between rounded-md border-2 p-4 hover:bg-accent hover:text-accent-foreground",
                          theme === 'light' ? "border-primary bg-accent" : "border-muted bg-transparent"
                        )}
                      >
                        <Sun className="mb-3 h-6 w-6" />
                        <span className="text-xs font-medium">{t('settings.light')}</span>
                      </button>
                      <button
                        onClick={() => setTheme('dark')}
                        className={cn(
                          "flex flex-col items-center justify-between rounded-md border-2 p-4 hover:bg-accent hover:text-accent-foreground",
                          theme === 'dark' ? "border-primary bg-accent" : "border-muted bg-transparent"
                        )}
                      >
                        <Moon className="mb-3 h-6 w-6" />
                        <span className="text-xs font-medium">{t('settings.dark')}</span>
                      </button>
                      <button
                        onClick={() => setTheme('system')}
                        className={cn(
                          "flex flex-col items-center justify-between rounded-md border-2 p-4 hover:bg-accent hover:text-accent-foreground",
                          theme === 'system' ? "border-primary bg-accent" : "border-muted bg-transparent"
                        )}
                      >
                        <Laptop className="mb-3 h-6 w-6" />
                        <span className="text-xs font-medium">{t('settings.system')}</span>
                      </button>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label>{t('settings.language')}</Label>
                    <Select value={i18n.language} onValueChange={handleLanguageChange}>
                      <SelectTrigger>
                        <Globe className="mr-2 h-4 w-4 text-muted-foreground" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang.value} value={lang.value}>
                            {lang.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Timezone</Label>
                    <Select defaultValue="UTC">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {timezones.map((tz) => (
                          <SelectItem key={tz.value} value={tz.value}>
                            {tz.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-destructive/20">
                <CardHeader>
                  <CardTitle className="text-destructive">{t('settings.dangerZone')}</CardTitle>
                  <CardDescription>Irreversible account actions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg bg-destructive/5 border-destructive/10">
                    <div>
                      <p className="font-medium text-destructive">{t('settings.deleteAccount')}</p>
                      <p className="text-sm text-muted-foreground">
                        Permanently delete your account
                      </p>
                    </div>
                    <Button variant="destructive" size="sm">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <Card>
                <CardHeader>
                  <CardTitle>{t('notifications.settings')}</CardTitle>
                  <CardDescription>Manage your notification preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                   <div className="space-y-4">
                     <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Email Notifications</h3>
                    {['task_assigned', 'comment_reply', 'due_date_reminder'].map((type) => (
                      <div key={type} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{t(`notifications.types.${type}`)}</p>
                          <p className="text-xs text-muted-foreground">
                            Receive notifications when {type.replace(/_/g, ' ')}
                          </p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    ))}
                   </div>
                   <Separator />
                   <div className="space-y-4">
                     <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Push Notifications</h3>
                     <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">Mobile Push</p>
                          <p className="text-xs text-muted-foreground">
                            Receive push notifications on your mobile device
                          </p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                   </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <Card>
                <CardHeader>
                  <CardTitle>{t('settings.password')}</CardTitle>
                  <CardDescription>Update your password</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Current Password</Label>
                    <div className="relative">
                      <Input type="password" />
                      <Key className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>New Password</Label>
                    <Input type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label>Confirm New Password</Label>
                    <Input type="password" />
                  </div>
                  <div className="flex justify-end">
                     <Button>{t('settings.password')}</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{t('settings.mfa')}</CardTitle>
                  <CardDescription>Add an extra layer of security</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                        <Smartphone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">Two-Factor Authentication</p>
                        <p className="text-sm text-muted-foreground">
                          Secure your account with 2FA
                        </p>
                      </div>
                    </div>
                    <Button variant="outline">Enable</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
