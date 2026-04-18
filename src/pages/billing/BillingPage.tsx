import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  CreditCard,
  Zap,
  Users,
  HardDrive,
  Webhook,
  Shield,
  Palette,
  FileText
} from 'lucide-react';
import { useBillingStore } from '@/stores';
import { planFeaturesMap } from '@/stores/billingStore';
import type { PlanTier } from '@/types';
import { cn } from '@/lib/utils';

const plans: PlanTier[] = ['free', 'starter', 'professional', 'enterprise'];

export function BillingPage() {
  const { t } = useTranslation();
  const { subscription, getUsagePercentage, getCurrentUsage, upgradePlan } = useBillingStore();
  const [selectedPlan, setSelectedPlan] = useState<PlanTier | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const currentPlan = subscription?.plan || 'free';

  const automationUsage = getUsagePercentage('automation_runs');
  const storageUsage = getUsagePercentage('storage_bytes');

  const formatNumber = (num: number) => {
    if (num === Infinity) return '∞';
    return num.toLocaleString();
  };

  const planPrices: Record<PlanTier, { monthly: number; annual: number }> = {
    free: { monthly: 0, annual: 0 },
    starter: { monthly: 12, annual: 115 },
    professional: { monthly: 25, annual: 240 },
    enterprise: { monthly: 0, annual: 0 }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('billing.title')}</h1>
        <p className="text-muted-foreground mt-2">
          Manage your subscription and billing details.
        </p>
      </div>

      {/* Usage Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Plan</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold capitalize">{t(`billing.plans.${currentPlan}`)}</div>
            <p className="text-xs text-muted-foreground">
              {billingCycle === 'monthly' ? 'Billed monthly' : 'Billed annually'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('billing.features.automationRuns')}</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{automationUsage}%</div>
            <Progress value={automationUsage} className="mt-2 h-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {getCurrentUsage('automation_runs')} / {formatNumber(planFeaturesMap[currentPlan].maxAutomationRules)} runs
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('billing.features.fileStorage')}</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{storageUsage}%</div>
            <Progress value={storageUsage} className="mt-2 h-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {getCurrentUsage('storage_bytes')} / {formatNumber(planFeaturesMap[currentPlan].fileStorageGB)} GB
            </p>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Plan Selection */}
      <div className="space-y-6">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <h2 className="text-2xl font-bold tracking-tight">{t('billing.changePlan')}</h2>
          <p className="text-muted-foreground max-w-[600px]">
            Choose the perfect plan for your team. Upgrade or downgrade at any time.
          </p>
          <div className="flex items-center space-x-4 mt-2">
            <Label htmlFor="billing-mode" className={cn("cursor-pointer", billingCycle === 'monthly' ? "text-foreground" : "text-muted-foreground")}>
              {t('billing.billingCycle.monthly')}
            </Label>
            <Switch
              id="billing-mode"
              checked={billingCycle === 'annual'}
              onCheckedChange={(checked) => setBillingCycle(checked ? 'annual' : 'monthly')}
            />
            <Label htmlFor="billing-mode" className={cn("cursor-pointer", billingCycle === 'annual' ? "text-foreground" : "text-muted-foreground")}>
              {t('billing.billingCycle.annual')} <span className="text-xs text-primary font-medium ml-1">(Save 20%)</span>
            </Label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {plans.map((plan) => {
            const features = planFeaturesMap[plan];
            const isCurrentPlan = currentPlan === plan;
            const price = planPrices[plan][billingCycle];

            return (
              <Card
                key={plan}
                className={cn(
                  "relative flex flex-col transition-all duration-200 hover:shadow-lg",
                  isCurrentPlan ? "border-primary shadow-md" : "border-border",
                  plan === 'professional' && !isCurrentPlan ? "border-primary/50 shadow-sm" : ""
                )}
              >
                {isCurrentPlan && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="default" className="px-3 py-1">
                      Current Plan
                    </Badge>
                  </div>
                )}
                {plan === 'professional' && !isCurrentPlan && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="secondary" className="px-3 py-1 bg-primary/10 text-primary hover:bg-primary/20">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader>
                  <CardTitle className="text-xl">{t(`billing.plans.${plan}`)}</CardTitle>
                  <CardDescription className="min-h-[40px]">
                    {plan === 'free' && 'Perfect for getting started'}
                    {plan === 'starter' && 'For small teams and startups'}
                    {plan === 'professional' && 'For growing businesses'}
                    {plan === 'enterprise' && 'For large organizations'}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="flex-1 space-y-6">
                  <div className="flex items-baseline justify-center">
                    {plan === 'enterprise' ? (
                      <span className="text-3xl font-bold tracking-tight">Custom</span>
                    ) : (
                      <>
                        <span className="text-3xl font-bold tracking-tight">${price}</span>
                        <span className="text-sm font-medium text-muted-foreground">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                      </>
                    )}
                  </div>

                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary shrink-0" />
                      <span>{formatNumber(features.maxUsers)} {t('billing.features.users')}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-primary shrink-0" />
                      <span>{formatNumber(features.maxAutomationRules)} {t('billing.features.automationRules')}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <HardDrive className="h-4 w-4 text-primary shrink-0" />
                      <span>{features.fileStorageGB === Infinity ? 'Unlimited' : `${features.fileStorageGB}GB`} Storage</span>
                    </li>
                    {features.apiAccess && (
                      <li className="flex items-center gap-2">
                        <Webhook className="h-4 w-4 text-primary shrink-0" />
                        <span>API Access</span>
                      </li>
                    )}
                    {features.ssoEnabled && (
                      <li className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-primary shrink-0" />
                        <span>SSO Security</span>
                      </li>
                    )}
                    {features.customBranding && (
                      <li className="flex items-center gap-2">
                        <Palette className="h-4 w-4 text-primary shrink-0" />
                        <span>Custom Branding</span>
                      </li>
                    )}
                    {features.auditLog && (
                      <li className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-primary shrink-0" />
                        <span>Audit Logs</span>
                      </li>
                    )}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    className="w-full"
                    variant={isCurrentPlan ? 'outline' : (plan === 'professional' ? 'default' : 'secondary')}
                    disabled={isCurrentPlan}
                    onClick={() => setSelectedPlan(plan)}
                  >
                    {isCurrentPlan ? 'Current Plan' : (plan === 'enterprise' ? t('billing.contactSales') : t('billing.upgrade'))}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>{t('billing.invoices')}</CardTitle>
          <CardDescription>View and download your past invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="p-8 text-center text-muted-foreground">
              <FileText className="h-10 w-10 mx-auto mb-3 opacity-50" />
              <p>{t('billing.noInvoices')}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upgrade Dialog */}
      <Dialog open={!!selectedPlan} onOpenChange={() => setSelectedPlan(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{t('billing.confirmUpgrade')}</DialogTitle>
            <DialogDescription>
              You are about to upgrade to the <span className="font-medium text-foreground">{selectedPlan ? t(`billing.plans.${selectedPlan}`) : ''}</span> plan.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
              <div className="space-y-0.5">
                <p className="text-sm font-medium">New Plan</p>
                <p className="text-xs text-muted-foreground capitalize">{selectedPlan} ({billingCycle})</p>
              </div>
              <div className="font-bold">
                ${selectedPlan && planPrices[selectedPlan][billingCycle]}
                <span className="text-xs font-normal text-muted-foreground">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Your payment method on file will be charged immediately.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedPlan(null)}>
              {t('app.cancel')}
            </Button>
            <Button onClick={() => {
              if (selectedPlan) {
                upgradePlan(selectedPlan, billingCycle);
                setSelectedPlan(null);
              }
            }}>
              Confirm Upgrade
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
