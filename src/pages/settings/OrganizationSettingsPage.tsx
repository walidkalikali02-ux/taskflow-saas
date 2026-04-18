import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useAuthStore } from '@/stores';
import { Building2, Palette, Shield, Upload, Lock, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export function OrganizationSettingsPage() {
  const { t } = useTranslation();
  const { currentOrganization } = useAuthStore();
  const [activeSection, setActiveSection] = useState('general');

  const navItems = [
    { id: 'general', label: t('app.general'), icon: Building2 },
    { id: 'branding', label: t('organization.branding'), icon: Palette },
    { id: 'security', label: t('organization.security'), icon: Shield },
    { id: 'billing', label: t('organization.billing'), icon: Lock },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{t('organization.settings')}</h1>
        <p className="text-muted-foreground">{t('organization.title')}</p>
      </div>

      <Separator className="my-6" />

      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3">
          <nav className="flex flex-col space-y-1 sticky top-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-all duration-200 text-left group",
                  activeSection === item.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className={cn(
                  "h-4 w-4 transition-colors",
                   activeSection === item.id ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
                )} />
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="lg:col-span-9 space-y-6">
          {activeSection === 'general' && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500 fade-in">
              <Card className="border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle>{t('organization.title')}</CardTitle>
                  <CardDescription>Manage your organization details and visibility</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label>{t('organization.name')}</Label>
                      <Input defaultValue={currentOrganization?.name} className="max-w-md" />
                      <p className="text-[0.8rem] text-muted-foreground">
                        This is your organization's visible name within the application.
                      </p>
                    </div>
                    
                    <Separator />
                    
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>{t('organization.slug')}</Label>
                        <div className="flex">
                          <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
                            app.com/
                          </span>
                          <Input className="rounded-l-none" defaultValue={currentOrganization?.slug} />
                        </div>
                        <p className="text-[0.8rem] text-muted-foreground">
                          Your unique organization URL identifier.
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Label>{t('organization.billingEmail')}</Label>
                        <Input type="email" placeholder="billing@company.com" />
                        <p className="text-[0.8rem] text-muted-foreground">
                          Invoices and billing notifications will be sent here.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4 bg-muted/20 flex justify-between">
                  <p className="text-xs text-muted-foreground">
                    Last updated: {new Date().toLocaleDateString()}
                  </p>
                  <Button>{t('app.save')}</Button>
                </CardFooter>
              </Card>

              <Card className="border-destructive/30 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-destructive flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Danger Zone
                  </CardTitle>
                  <CardDescription>Irreversible and destructive actions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border border-destructive/20 bg-destructive/5 p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h4 className="font-medium text-destructive">Delete Organization</h4>
                        <p className="text-sm text-destructive/80 mt-1">
                          Permanently delete this organization and all its data. This action cannot be undone.
                        </p>
                      </div>
                      <Button variant="destructive" className="shrink-0">Delete Organization</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === 'branding' && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500 fade-in">
              <Card className="border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle>{t('organization.branding')}</CardTitle>
                  <CardDescription>Customize your organization's appearance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <Label>{t('organization.logo')}</Label>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                      <div className="h-24 w-24 bg-muted rounded-lg flex items-center justify-center border border-dashed border-muted-foreground/25 relative overflow-hidden group">
                        <Building2 className="h-10 w-10 text-muted-foreground group-hover:scale-110 transition-transform duration-300" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                          <Upload className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      <div className="space-y-2 flex-1">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Upload className="mr-2 h-4 w-4" />
                            Upload Logo
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                            Remove
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Recommended size: 512x512px. Max file size: 2MB. Supported formats: JPG, PNG, SVG.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <Separator />

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>{t('organization.primaryColor')}</Label>
                      <div className="flex gap-2">
                        <div className="relative">
                          <Input type="color" defaultValue="#3b82f6" className="w-10 h-10 p-0.5 rounded-md cursor-pointer border-2 border-transparent hover:border-primary/50 transition-colors" />
                        </div>
                        <Input defaultValue="#3b82f6" className="font-mono uppercase" />
                      </div>
                      <p className="text-[0.8rem] text-muted-foreground">
                        Used for buttons, links, and active states.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label>{t('organization.accentColor')}</Label>
                      <div className="flex gap-2">
                         <div className="relative">
                           <Input type="color" defaultValue="#10b981" className="w-10 h-10 p-0.5 rounded-md cursor-pointer border-2 border-transparent hover:border-primary/50 transition-colors" />
                         </div>
                        <Input defaultValue="#10b981" className="font-mono uppercase" />
                      </div>
                      <p className="text-[0.8rem] text-muted-foreground">
                         Used for success states and secondary highlights.
                      </p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4 bg-muted/20 flex justify-end">
                  <Button>{t('app.save')}</Button>
                </CardFooter>
              </Card>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500 fade-in">
              <Card className="border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle>{t('organization.security')}</CardTitle>
                  <CardDescription>Security settings and authentication policies</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between space-x-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-primary" />
                        <Label className="text-base font-medium">{t('organization.sso')}</Label>
                      </div>
                      <p className="text-sm text-muted-foreground max-w-[80%]">
                        Require Single Sign-On (SSO) for all members. This enforces login via your identity provider.
                      </p>
                    </div>
                    <Switch />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between space-x-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Lock className="h-4 w-4 text-primary" />
                        <Label className="text-base font-medium">Two-Factor Authentication</Label>
                      </div>
                      <p className="text-sm text-muted-foreground max-w-[80%]">
                        Require 2FA for all members to access the organization. Members will be prompted to set it up on next login.
                      </p>
                    </div>
                    <Switch />
                  </div>
                  <Separator />
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-primary" />
                      <Label className="text-base font-medium">Password Policy</Label>
                    </div>
                    <div className="grid gap-2 text-sm text-muted-foreground bg-muted/30 p-4 rounded-lg border border-border/50">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                        Minimum 8 characters
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                        At least one uppercase letter
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                        At least one number
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                        At least one special character
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4 bg-muted/20 flex justify-end">
                  <Button>{t('app.save')}</Button>
                </CardFooter>
              </Card>
            </div>
          )}

          {activeSection === 'billing' && (
             <div className="space-y-6 animate-in slide-in-from-right-4 duration-500 fade-in">
                <Card className="border-border/60 shadow-sm">
                  <CardHeader>
                    <CardTitle>{t('organization.billing')}</CardTitle>
                    <CardDescription>Manage your subscription and billing details</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                     <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                       <Lock className="h-8 w-8 text-primary" />
                     </div>
                     <div>
                       <h3 className="text-lg font-medium">Billing Management</h3>
                       <p className="text-muted-foreground max-w-sm mt-1">
                         View your invoices, manage payment methods, and upgrade your plan.
                       </p>
                     </div>
                     <Button onClick={() => window.location.href = '/billing'}>
                       Go to Billing Portal
                     </Button>
                  </CardContent>
                </Card>
             </div>
          )}
        </main>
      </div>
    </div>
  );
}
