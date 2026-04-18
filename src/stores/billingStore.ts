import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Subscription, Invoice, UsageRecord, PlanTier, PlanFeatures } from '@/types';

interface BillingState {
  subscription: Subscription | null;
  invoices: Invoice[];
  usageRecords: UsageRecord[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setSubscription: (subscription: Subscription | null) => void;
  setInvoices: (invoices: Invoice[]) => void;
  setUsageRecords: (records: UsageRecord[]) => void;
  
  // Subscription actions
  upgradePlan: (plan: PlanTier, billingCycle: 'monthly' | 'annual') => Promise<void>;
  downgradePlan: (plan: PlanTier) => Promise<void>;
  cancelSubscription: () => Promise<void>;
  resumeSubscription: () => Promise<void>;
  addSeats: (count: number) => Promise<void>;
  removeSeats: (count: number) => Promise<void>;
  
  // Usage
  getCurrentUsage: (metric: UsageRecord['metric']) => number;
  getUsageLimit: (metric: UsageRecord['metric']) => number;
  getUsagePercentage: (metric: UsageRecord['metric']) => number;
  
  // Plan features
  getPlanFeatures: (plan?: PlanTier) => PlanFeatures;
  hasFeature: (feature: keyof PlanFeatures) => boolean;
  isWithinLimit: (metric: UsageRecord['metric'], value: number) => boolean;
  
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

const planFeaturesMap: Record<PlanTier, PlanFeatures> = {
  free: {
    maxUsers: 3,
    maxWorkspaces: 1,
    maxAutomationRules: 5,
    maxAutomationRuns: 100,
    logRetentionDays: 7,
    fileStorageGB: 0.5,
    maxCustomFields: 5,
    apiAccess: false,
    ssoEnabled: false,
    customBranding: false,
    auditLog: false,
    customDomain: false,
    webhookEndpoints: 0,
    maxEmailsPerMonth: 0
  },
  starter: {
    maxUsers: 15,
    maxWorkspaces: 5,
    maxAutomationRules: 50,
    maxAutomationRuns: 5000,
    logRetentionDays: 30,
    fileStorageGB: 5,
    maxCustomFields: 20,
    apiAccess: true,
    ssoEnabled: false,
    customBranding: false,
    auditLog: false,
    customDomain: false,
    webhookEndpoints: 3,
    maxEmailsPerMonth: 100
  },
  professional: {
    maxUsers: Infinity,
    maxWorkspaces: Infinity,
    maxAutomationRules: 500,
    maxAutomationRuns: 50000,
    logRetentionDays: 90,
    fileStorageGB: 50,
    maxCustomFields: Infinity,
    apiAccess: true,
    ssoEnabled: true,
    customBranding: true,
    auditLog: true,
    customDomain: false,
    webhookEndpoints: 20,
    maxEmailsPerMonth: 5000
  },
  enterprise: {
    maxUsers: Infinity,
    maxWorkspaces: Infinity,
    maxAutomationRules: Infinity,
    maxAutomationRuns: Infinity,
    logRetentionDays: 365,
    fileStorageGB: Infinity,
    maxCustomFields: Infinity,
    apiAccess: true,
    ssoEnabled: true,
    customBranding: true,
    auditLog: true,
    customDomain: true,
    webhookEndpoints: Infinity,
    maxEmailsPerMonth: Infinity
  }
};

export const useBillingStore = create<BillingState>()(
  persist(
    (set, get) => ({
      subscription: null,
      invoices: [],
      usageRecords: [],
      isLoading: false,
      error: null,

      setSubscription: (subscription) => set({ subscription }),
      setInvoices: (invoices) => set({ invoices }),
      setUsageRecords: (records) => set({ usageRecords: records }),

      upgradePlan: async (plan, billingCycle) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          const newSubscription: Subscription = {
            id: `sub_${Date.now()}`,
            organizationId: '', // Set by caller
            stripeSubscriptionId: `stripe_${Date.now()}`,
            stripeCustomerId: `cust_${Date.now()}`,
            plan,
            status: 'active',
            billingCycle,
            currentPeriodStart: new Date(),
            currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            seatCount: 1,
            createdAt: new Date()
          };
          
          set({ subscription: newSubscription, isLoading: false });
        } catch {
          set({ error: 'Failed to upgrade plan', isLoading: false });
        }
      },

      downgradePlan: async (plan) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 1000));
          const { subscription } = get();
          if (subscription) {
            set({ 
              subscription: { ...subscription, plan },
              isLoading: false 
            });
          }
        } catch {
          set({ error: 'Failed to downgrade plan', isLoading: false });
        }
      },

      cancelSubscription: async () => {
        set({ isLoading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 1000));
          const { subscription } = get();
          if (subscription) {
            set({ 
              subscription: { ...subscription, status: 'canceled', canceledAt: new Date() },
              isLoading: false 
            });
          }
        } catch {
          set({ error: 'Failed to cancel subscription', isLoading: false });
        }
      },

      resumeSubscription: async () => {
        set({ isLoading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 1000));
          const { subscription } = get();
          if (subscription) {
            set({ 
              subscription: { ...subscription, status: 'active', canceledAt: undefined },
              isLoading: false 
            });
          }
        } catch {
          set({ error: 'Failed to resume subscription', isLoading: false });
        }
      },

      addSeats: async (count) => {
        const { subscription } = get();
        if (subscription) {
          set({ 
            subscription: { ...subscription, seatCount: subscription.seatCount + count }
          });
        }
      },

      removeSeats: async (count) => {
        const { subscription } = get();
        if (subscription && subscription.seatCount > count) {
          set({ 
            subscription: { ...subscription, seatCount: subscription.seatCount - count }
          });
        }
      },

      getCurrentUsage: (metric) => {
        const records = get().usageRecords.filter(r => r.metric === metric);
        return records.reduce((sum, r) => sum + r.value, 0);
      },

      getUsageLimit: (metric) => {
        const { subscription } = get();
        const plan = subscription?.plan || 'free';
        const features = planFeaturesMap[plan];
        
        switch (metric) {
          case 'automation_runs': return features.maxAutomationRuns;
          case 'api_calls': return features.apiAccess ? Infinity : 0;
          case 'storage_bytes': return features.fileStorageGB * 1024 * 1024 * 1024;
          case 'emails_sent': return features.maxEmailsPerMonth;
          default: return 0;
        }
      },

      getUsagePercentage: (metric) => {
        const current = get().getCurrentUsage(metric);
        const limit = get().getUsageLimit(metric);
        if (limit === Infinity) return 0;
        if (limit === 0) return 100;
        return Math.round((current / limit) * 100);
      },

      getPlanFeatures: (plan) => {
        return planFeaturesMap[plan || get().subscription?.plan || 'free'];
      },

      hasFeature: (feature) => {
        const features = get().getPlanFeatures();
        return !!features[feature];
      },

      isWithinLimit: (metric, value) => {
        const current = get().getCurrentUsage(metric);
        const limit = get().getUsageLimit(metric);
        if (limit === Infinity) return true;
        return current + value <= limit;
      },

      setIsLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error })
    }),
    {
      name: 'billing-storage',
      partialize: (state) => ({
        subscription: state.subscription
      })
    }
  )
);

export { planFeaturesMap };
