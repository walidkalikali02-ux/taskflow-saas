toolName: todo_write
            
status: success
          
Todos updated: 4 items
          

        
            
toolName: search_codebase
            
status: success
          
query: overall app architecture, entry point, routing, layouts, providers
          

        
            
toolName: search_codebase
            
status: success
          
query: state management stores, zustand usage, auth/workspace/automation/notification/billing store structure
          

        
            
toolName: search_codebase
            
status: success
          
query: UI components and shared utilities, design system, Tailwind usage, cn helper, ui folder patterns
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/main.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/App.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/i18n/index.ts
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/layouts/MainLayout.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/layouts/AuthLayout.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/components/layout/Header.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/components/layout/Sidebar.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/stores/index.ts
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/types/index.ts
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/types/index.ts
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/types/index.ts
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/types/index.ts
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/utils/taskUtils.ts
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/pages/dashboard/DashboardPage.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/pages/tasks/TasksPage.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/pages/automations/AutomationBuilderPage.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/pages/automations/AutomationsPage.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/pages/analytics/AnalyticsPage.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/pages/notifications/NotificationsPage.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/pages/workspaces/WorkspacesPage.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/pages/search/SearchPage.tsx
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/pages/auth/LoginPage.tsx
          

        
            
toolName: todo_write
            
status: success
          
Todos updated: 4 items
          

        
            
toolName: todo_write
            
status: success
          
Todos updated: 4 items
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/hooks/useTheme.ts
          

        
            
toolName: view_files
            
status: success
          
            
filePath: /Users/macbookair/Downloads/app/src/lib/utils.ts
          

        
            
toolName: todo_write
            
status: success
          
Todos updated: 4 items
          
**System Overview**
- TaskFlow is a SaaS-style task and automation platform with multi-tenant orgs, workspaces, task management, automation rules, analytics, billing, integrations, notifications, and API/webhooks. The main feature surface is organized into pages under src/pages and navigated via a sidebar and header layout. [App.tsx](file:///Users/macbookair/Downloads/app/src/App.tsx#L1-L130)

**Runtime Bootstrapping**
- The app initializes React in main.tsx, loads global Tailwind styles, and bootstraps i18n before rendering. [main.tsx](file:///Users/macbookair/Downloads/app/src/main.tsx#L1-L11)
- App.tsx hosts routing, auth gating, RTL direction updates, and the global Toaster for notifications. [App.tsx](file:///Users/macbookair/Downloads/app/src/App.tsx#L1-L130)

**Routing & Access Control**
- Auth routes are wrapped by AuthLayout (login/register/MFA/forgot password). Protected routes are wrapped by MainLayout and require isAuthenticated. [App.tsx](file:///Users/macbookair/Downloads/app/src/App.tsx#L81-L125)
- App.tsx also ensures a default workspace exists for authenticated users and selects it on load. [App.tsx](file:///Users/macbookair/Downloads/app/src/App.tsx#L53-L79)

**Layouts & Navigation**
- MainLayout composes the application shell: Sidebar + Header + main outlet + CommandPalette. It also sets the document direction to RTL/LTR. [MainLayout.tsx](file:///Users/macbookair/Downloads/app/src/layouts/MainLayout.tsx#L1-L55)
- Sidebar provides navigation sections (core, analytics, integrations, settings), handles collapsed state, badges (notifications), and RTL-aware alignment. [Sidebar.tsx](file:///Users/macbookair/Downloads/app/src/components/layout/Sidebar.tsx#L1-L258)
- Header includes global search, quick create, notifications, theme toggle, language toggle, and user menu. [Header.tsx](file:///Users/macbookair/Downloads/app/src/components/layout/Header.tsx#L1-L186)

**Internationalization & RTL**
- i18n setup uses i18next with Arabic and English resources, Arabic as the default language and fallback, and localStorage detection. [i18n/index.ts](file:///Users/macbookair/Downloads/app/src/i18n/index.ts#L1-L33)
- App.tsx applies document direction and language attribute on language changes. [App.tsx](file:///Users/macbookair/Downloads/app/src/App.tsx#L47-L51)
- Language toggles exist in both AuthLayout and Header. [AuthLayout.tsx](file:///Users/macbookair/Downloads/app/src/layouts/AuthLayout.tsx#L6-L90), [Header.tsx](file:///Users/macbookair/Downloads/app/src/components/layout/Header.tsx#L48-L143)
- Arabic and English translation catalogs live in i18n/locales. [ar.json](file:///Users/macbookair/Downloads/app/src/i18n/locales/ar.json), [en.json](file:///Users/macbookair/Downloads/app/src/i18n/locales/en.json)

**State Management (Zustand)**
- Auth store: user, orgs, memberships, session, permissions, login/register/logout, organization switching. [authStore.ts](file:///Users/macbookair/Downloads/app/src/stores/authStore.ts#L1-L228)
- Workspace store: workspaces, tasks, views, filters, sorting, and task CRUD utilities. [workspaceStore.ts](file:///Users/macbookair/Downloads/app/src/stores/workspaceStore.ts#L1-L182)
- Automation store: rules, logs, execution stats, rule operations, testing/execution simulations. [automationStore.ts](file:///Users/macbookair/Downloads/app/src/stores/automationStore.ts#L1-L303)
- Billing store: subscription state, invoices, usage tracking, plan features and limits. [billingStore.ts](file:///Users/macbookair/Downloads/app/src/stores/billingStore.ts#L1-L265)
- Notification store: notifications, preferences, unread counts, and simulated incoming events. [notificationStore.ts](file:///Users/macbookair/Downloads/app/src/stores/notificationStore.ts#L1-L184)
- Store exports are centralized for easy import. [stores/index.ts](file:///Users/macbookair/Downloads/app/src/stores/index.ts#L1-L5)

**Domain Model (Types)**
- Multi-tenant entities: Organization, Workspace, Membership, Roles/Permissions. [types/index.ts](file:///Users/macbookair/Downloads/app/src/types/index.ts#L10-L112)
- Auth/User: User, Session, Invitation, MFA fields, preferredLanguage. [types/index.ts](file:///Users/macbookair/Downloads/app/src/types/index.ts#L70-L133)
- Tasks: Task, comments, attachments, subtasks, filters and saved views. [types/index.ts](file:///Users/macbookair/Downloads/app/src/types/index.ts#L195-L610)
- Automation engine: triggers, conditions, actions, rules, logs and action results. [types/index.ts](file:///Users/macbookair/Downloads/app/src/types/index.ts#L256-L393)
- Notifications, API keys, webhooks, audit logs, analytics metrics, integrations, i18n config. [types/index.ts](file:///Users/macbookair/Downloads/app/src/types/index.ts#L395-L657)

**Core Feature Modules (Pages)**
- Dashboard: summary metrics, recent tasks, automation usage, and quick actions. [DashboardPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/dashboard/DashboardPage.tsx#L1-L200)
- Tasks: list/table, kanban, calendar views with filters, search, and quick create. [TasksPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/tasks/TasksPage.tsx#L1-L177), [TaskTable.tsx](file:///Users/macbookair/Downloads/app/src/components/tasks/TaskTable.tsx), [TaskKanban.tsx](file:///Users/macbookair/Downloads/app/src/components/tasks/TaskKanban.tsx), [TaskCalendar.tsx](file:///Users/macbookair/Downloads/app/src/components/tasks/TaskCalendar.tsx)
- Task details: detail view with status, priority, comments, attachments, and timeline sections. [TaskDetailPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/tasks/TaskDetailPage.tsx#L1-L291)
- Automations: listing, status toggles, stats, and templates entry points. [AutomationsPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/automations/AutomationsPage.tsx#L1-L210)
- Automation builder: visual flow editor for trigger/conditions/actions, with configuration panel. [AutomationBuilderPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/automations/AutomationBuilderPage.tsx#L1-L200)
- Analytics: overview dashboards and tabs with placeholder charts and data. [AnalyticsPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/analytics/AnalyticsPage.tsx#L1-L200)
- Workspaces: create/manage workspaces and select active workspace. [WorkspacesPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/workspaces/WorkspacesPage.tsx#L1-L156)
- Notifications: inbox, read/unread tabs, and settings modal. [NotificationsPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/notifications/NotificationsPage.tsx#L1-L200)
- Search: unified search across tasks and automations with filtering tabs. [SearchPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/search/SearchPage.tsx#L1-L200)
- Auth: login flow with validation and social buttons (mocked). [LoginPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/auth/LoginPage.tsx#L1-L120)

**UI System & Styling**
- UI primitives live under src/components/ui and are composed into pages and layouts. They use Tailwind classes with cn() for merging. [utils.ts](file:///Users/macbookair/Downloads/app/src/lib/utils.ts#L1-L6)
- Tailwind CSS variables and theming are defined in index.css with light/dark palettes and sidebar tokens. [index.css](file:///Users/macbookair/Downloads/app/src/index.css#L1-L75)

**Theme Management**
- useTheme persists theme choice to localStorage and syncs with OS dark mode when set to system. [useTheme.ts](file:///Users/macbookair/Downloads/app/src/hooks/useTheme.ts#L1-L45)

**Task Utilities**
- taskUtils provides Arabic-named helpers with English aliases for create/update/delete/assign/move tasks, all operating on the workspace store. [taskUtils.ts](file:///Users/macbookair/Downloads/app/src/utils/taskUtils.ts#L1-L221)

**Data Flow Examples**
- Auth flow: LoginPage calls useAuthStore.login → App.tsx sees isAuthenticated and routes into MainLayout. [LoginPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/auth/LoginPage.tsx#L31-L62), [App.tsx](file:///Users/macbookair/Downloads/app/src/App.tsx#L81-L125)
- Workspace bootstrap: App.tsx creates a default workspace on first authenticated load and sets it as current. [App.tsx](file:///Users/macbookair/Downloads/app/src/App.tsx#L53-L79)
- Task CRUD: TasksPage drives filters and views; taskUtils writes to workspace store and updates timestamps. [TasksPage.tsx](file:///Users/macbookair/Downloads/app/src/pages/tasks/TasksPage.tsx#L33-L177), [taskUtils.ts](file:///Users/macbookair/Downloads/app/src/utils/taskUtils.ts#L21-L221)
- RTL flow: i18n sets Arabic as default; App.tsx updates document direction; layouts and sidebar adapt alignment. [i18n/index.ts](file:///Users/macbookair/Downloads/app/src/i18n/index.ts#L1-L33), [App.tsx](file:///Users/macbookair/Downloads/app/src/App.tsx#L47-L51), [Sidebar.tsx](file:///Users/macbookair/Downloads/app/src/components/layout/Sidebar.tsx#L80-L239)

**Multi-Tenant Data Isolation - Mandatory Tenant Binding**
```
spec("Multi-Tenant Data Isolation - Mandatory Tenant Binding") { 
 
   given("the system is a multi-tenant SaaS platform") 
   and("entities include Tasks, AutomationRules, Logs, Columns, Views") 
   and("each request is executed within an authenticated session context") 

  function("tenant_scope_guard") { 
    assert("كل كيان بيانات (مهام، قواعد، سجلات، أعمدة، عروض) يجب أن يكون محدداً بـ tenant_id / organization_id") 
    assert("لا يُسمح بتسرب البيانات بين المستأجرين") 
  } 
 
   when("any entity is created") 
   then("the entity MUST include tenant_id and organization_id") 
   and("tenant_id MUST be derived from the authenticated session") 
   and("organization_id MUST belong to the tenant") 
   and("creation MUST fail if either identifier is missing") 
 
   when("any entity is read") 
   then("query MUST enforce WHERE tenant_id = session.tenant_id") 
  and("استعلامات قاعدة البيانات MUST تفرض تصفية المستأجر على مستوى ORM/الوسيط (أمان على مستوى الصف أو نطاق الاستعلام)") 
   and("records belonging to other tenants MUST NOT be returned") 
   and("cross-tenant access MUST return 403 or empty result") 
 
   when("any entity is updated") 
   then("update MUST enforce WHERE tenant_id = session.tenant_id") 
   and("attempt to modify cross-tenant record MUST fail with 403") 
 
   when("any entity is deleted") 
   then("delete MUST enforce WHERE tenant_id = session.tenant_id") 
   and("cross-tenant delete attempt MUST fail with 403") 
 
   when("bulk queries or analytics are executed") 
   then("aggregation MUST be scoped to tenant_id") 
   and("no global aggregation across tenants is allowed") 
 
   when("background jobs or automation rules execute") 
   then("execution context MUST include tenant_id") 
   and("rule execution MUST only affect entities within the same tenant") 
 
   when("logs are written") 
   then("log entries MUST include tenant_id and organization_id") 
   and("logs MUST be queryable only within tenant scope") 
 
   invariant("No entity row may exist without tenant_id") 
   invariant("No entity row may exist without organization_id") 
   invariant("Cross-tenant joins are forbidden at the application layer") 
   invariant("Foreign keys MUST enforce tenant consistency") 
 
 }
```
