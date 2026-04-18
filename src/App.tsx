import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';

// Layouts
import { MainLayout } from '@/layouts/MainLayout';
import { AuthLayout } from '@/layouts/AuthLayout';

// Pages
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { MFAPage } from '@/pages/auth/MFAPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';

import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { TasksPage } from '@/pages/tasks/TasksPage';
import { TaskDetailPage } from '@/pages/tasks/TaskDetailPage';
import { AutomationsPage } from '@/pages/automations/AutomationsPage';
import { AutomationBuilderPage } from '@/pages/automations/AutomationBuilderPage';
import { WorkspacesPage } from '@/pages/workspaces/WorkspacesPage';
import { MembersPage } from '@/pages/members/MembersPage';
import { BillingPage } from '@/pages/billing/BillingPage';
import { AnalyticsPage } from '@/pages/analytics/AnalyticsPage';
import { AuditLogPage } from '@/pages/audit/AuditLogPage';
import { ApiKeysPage } from '@/pages/api/ApiKeysPage';
import { WebhooksPage } from '@/pages/api/WebhooksPage';
import { IntegrationsPage } from '@/pages/integrations/IntegrationsPage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import { OrganizationSettingsPage } from '@/pages/settings/OrganizationSettingsPage';
import { NotificationsPage } from '@/pages/notifications/NotificationsPage';
import { SearchPage } from '@/pages/search/SearchPage';

// Hooks
import { useAuthStore, useWorkspaceStore } from '@/stores';
import type { Workspace } from '@/types';
import { isRTL } from '@/i18n';

import './i18n';

function App() {
  const { i18n } = useTranslation();
  const { isAuthenticated, currentOrganization, user } = useAuthStore();
  const { workspaces, currentWorkspace, addWorkspace, setCurrentWorkspace } = useWorkspaceStore();

  // Apply RTL direction when language changes
  useEffect(() => {
    document.documentElement.dir = isRTL(i18n.language) ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  useEffect(() => {
    if (!isAuthenticated || !currentOrganization || !user) return;
    if (workspaces.length === 0) {
      const defaultWorkspace: Workspace = {
        id: `ws_${Date.now()}`,
        organizationId: currentOrganization.id,
        name: `${currentOrganization.name} Workspace`,
        visibility: 'private',
        createdBy: user.id,
        createdAt: new Date(),
      };
      addWorkspace(defaultWorkspace);
      setCurrentWorkspace(defaultWorkspace);
      return;
    }
    if (!currentWorkspace) {
      setCurrentWorkspace(workspaces[0]);
    }
  }, [
    isAuthenticated,
    currentOrganization,
    user,
    workspaces,
    currentWorkspace,
    addWorkspace,
    setCurrentWorkspace
  ]);

  return (
    <TooltipProvider>
      <BrowserRouter>
        <Routes>
          {/* Auth Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={
              isAuthenticated ? <Navigate to="/" /> : <LoginPage />
            } />
            <Route path="/register" element={
              isAuthenticated ? <Navigate to="/" /> : <RegisterPage />
            } />
            <Route path="/mfa" element={<MFAPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          </Route>

          {/* Protected Routes */}
          <Route element={
            isAuthenticated ? <MainLayout /> : <Navigate to="/login" />
          }>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/tasks/:id" element={<TaskDetailPage />} />
            <Route path="/automations" element={<AutomationsPage />} />
            <Route path="/automations/new" element={<AutomationBuilderPage />} />
            <Route path="/automations/:id" element={<AutomationBuilderPage />} />
            <Route path="/workspaces" element={<WorkspacesPage />} />
            <Route path="/members" element={<MembersPage />} />
            <Route path="/billing" element={<BillingPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/audit-log" element={<AuditLogPage />} />
            <Route path="/api-keys" element={<ApiKeysPage />} />
            <Route path="/webhooks" element={<WebhooksPage />} />
            <Route path="/integrations" element={<IntegrationsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/settings/organization" element={<OrganizationSettingsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/search" element={<SearchPage />} />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
      <Toaster position={isRTL(i18n.language) ? 'bottom-left' : 'bottom-right'} />
    </TooltipProvider>
  );
}

export default App;
