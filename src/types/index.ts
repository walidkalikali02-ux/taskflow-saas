// ============================================
// SaaS Automation Platform - TypeScript Types
// Supports Arabic & English (RTL/LTR)
// ============================================

// ============================================
// Organization & Multi-Tenancy
// ============================================

export type PlanTier = 'free' | 'starter' | 'professional' | 'enterprise';

export interface Organization {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  plan: PlanTier;
  settings: OrganizationSettings;
  branding: BrandingConfig;
  customDomain?: string;
  createdAt: Date;
  updatedAt: Date;
  suspendedAt?: Date;
  deletedAt?: Date;
}

export interface OrganizationSettings {
  timezone: string;
  locale: string;
  dateFormat: string;
  defaultColumns: ColumnDefinition[];
  dataRetentionDays: number;
  maxAutomationRulesPerWorkspace: number;
  allowedEmailDomains?: string[];
  enforceSSO: boolean;
}

export interface BrandingConfig {
  logoUrl?: string;
  faviconUrl?: string;
  primaryColor?: string;
  accentColor?: string;
  customCSS?: string;
}

export interface Workspace {
  id: string;
  organizationId: string;
  name: string;
  description?: string;
  icon?: string;
  visibility: 'public' | 'private';
  createdBy: string;
  createdAt: Date;
}

export interface ColumnDefinition {
  id: string;
  name: string;
  type: 'text' | 'number' | 'date' | 'select' | 'multiSelect' | 'checkbox' | 'user' | 'url';
  options?: string[];
  required?: boolean;
  defaultValue?: unknown;
}

// ============================================
// User & Authentication
// ============================================

export interface User {
  id: string;
  email: string;
  passwordHash?: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  emailVerified: boolean;
  mfaEnabled: boolean;
  mfaSecret?: string;
  status: 'active' | 'suspended' | 'deactivated';
  lastLoginAt?: Date;
  createdAt: Date;
  preferredLanguage: 'en' | 'ar';
}

export interface OrganizationMembership {
  id: string;
  userId: string;
  organizationId: string;
  role: string;
  invitedBy?: string;
  invitedAt?: Date;
  joinedAt?: Date;
  status: 'pending' | 'active' | 'suspended';
}

export interface Role {
  id: string;
  organizationId?: string;
  name: string;
  slug: string;
  permissions: Permission[];
  isCustom: boolean;
}

export interface Permission {
  resource: string;
  action: string;
  scope: 'all' | 'own' | 'workspace';
  workspaceId?: string;
}

export interface Session {
  id: string;
  userId: string;
  refreshToken: string;
  deviceInfo: string;
  ipAddress: string;
  expiresAt: Date;
  createdAt: Date;
  revokedAt?: Date;
}

export interface Invitation {
  id: string;
  organizationId: string;
  email: string;
  role: string;
  token: string;
  invitedBy: string;
  expiresAt: Date;
  acceptedAt?: Date;
}

// ============================================
// Subscription & Billing
// ============================================

export interface Subscription {
  id: string;
  organizationId: string;
  stripeSubscriptionId: string;
  stripeCustomerId: string;
  plan: PlanTier;
  status: 'trialing' | 'active' | 'past_due' | 'canceled' | 'suspended';
  billingCycle: 'monthly' | 'annual';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  seatCount: number;
  trialEndsAt?: Date;
  canceledAt?: Date;
  createdAt: Date;
}

export interface UsageRecord {
  id: string;
  organizationId: string;
  metric: 'automation_runs' | 'api_calls' | 'storage_bytes' | 'emails_sent';
  value: number;
  periodStart: Date;
  periodEnd: Date;
  recordedAt: Date;
}

export interface Invoice {
  id: string;
  organizationId: string;
  stripeInvoiceId: string;
  amountDue: number;
  amountPaid: number;
  currency: string;
  status: 'draft' | 'open' | 'paid' | 'void' | 'uncollectible';
  pdfUrl?: string;
  dueDate: Date;
  paidAt?: Date;
}

export interface PlanFeatures {
  maxUsers: number;
  maxWorkspaces: number;
  maxAutomationRules: number;
  maxAutomationRuns: number;
  logRetentionDays: number;
  fileStorageGB: number;
  maxCustomFields: number;
  apiAccess: boolean;
  ssoEnabled: boolean;
  customBranding: boolean;
  auditLog: boolean;
  customDomain: boolean;
  webhookEndpoints: number;
  maxEmailsPerMonth: number;
}

// ============================================
// Tasks
// ============================================

export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done' | 'archived';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Task {
  id: string;
  workspaceId: string;
  organizationId: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId?: string;
  creatorId: string;
  dueDate?: Date;
  startDate?: Date;
  completedAt?: Date;
  estimatedHours?: number;
  actualHours?: number;
  tags: string[];
  customFields: Record<string, unknown>;
  parentTaskId?: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export interface TaskComment {
  id: string;
  taskId: string;
  userId: string;
  content: string;
  mentions: string[];
  createdAt: Date;
  updatedAt?: Date;
}

export interface TaskAttachment {
  id: string;
  taskId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  url: string;
  uploadedBy: string;
  uploadedAt: Date;
}

export interface SubTask {
  id: string;
  parentTaskId: string;
  title: string;
  completed: boolean;
  position: number;
  createdAt: Date;
}

// ============================================
// Automation Engine
// ============================================

export type TriggerType = 
  | 'task_created'
  | 'task_updated'
  | 'task_moved'
  | 'task_completed'
  | 'task_overdue'
  | 'comment_added'
  | 'attachment_added'
  | 'member_joined'
  | 'recurring_schedule'
  | 'approval_requested'
  | 'approval_completed'
  | 'sla_breach'
  | 'integration_event'
  | 'bulk_update'
  | 'custom_event'
  | 'webhook_received';

export type ConditionOperator =
  | 'equals'
  | 'not_equals'
  | 'contains'
  | 'not_contains'
  | 'greater_than'
  | 'less_than'
  | 'is_empty'
  | 'is_not_empty'
  | 'matches_regex'
  | 'starts_with'
  | 'ends_with'
  | 'between'
  | 'in_list'
  | 'not_in_list'
  | 'has_changed_from_to'
  | 'has_any_value'
  | 'has_no_value'
  | 'count_greater_than'
  | 'count_less_than'
  | 'relative_date'
  | 'assigned_to_me'
  | 'cross_field_comparison';

export type ActionType =
  | 'update_field'
  | 'update_multiple_fields'
  | 'send_email'
  | 'send_slack_message'
  | 'send_teams_message'
  | 'send_sms'
  | 'create_calendar_event'
  | 'request_approval'
  | 'delay'
  | 'conditional_branch'
  | 'loop_over_subtasks'
  | 'aggregate_and_update'
  | 'generate_pdf'
  | 'run_script'
  | 'set_sla'
  | 'escalate'
  | 'tag_add'
  | 'tag_remove'
  | 'move_to_workspace'
  | 'start_timer'
  | 'stop_timer'
  | 'create_task'
  | 'delete_task'
  | 'send_webhook';

export interface AutomationRule {
  id: string;
  workspaceId: string;
  organizationId: string;
  name: string;
  description?: string;
  enabled: boolean;
  trigger: TriggerConfig;
  conditions: ConditionGroup;
  actions: ActionConfig[];
  priority: number;
  category?: string;
  version: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  lastExecutedAt?: Date;
  executionCount: number;
}

export interface TriggerConfig {
  type: TriggerType;
  config: Record<string, unknown>;
}

export interface ConditionGroup {
  operator: 'and' | 'or';
  conditions: (Condition | ConditionGroup)[];
}

export interface Condition {
  field: string;
  operator: ConditionOperator;
  value?: unknown;
  value2?: unknown;
}

export interface ActionConfig {
  type: ActionType;
  config: Record<string, unknown>;
  delay?: number;
  delayUnit?: 'minutes' | 'hours' | 'days';
}

export interface AutomationLog {
  id: string;
  ruleId: string;
  organizationId: string;
  triggerEvent: string;
  status: 'success' | 'failed' | 'skipped';
  executedAt: Date;
  executionTimeMs: number;
  inputData: Record<string, unknown>;
  outputData?: Record<string, unknown>;
  errorMessage?: string;
  actionResults: ActionResult[];
}

export interface ActionResult {
  actionIndex: number;
  actionType: ActionType;
  status: 'success' | 'failed' | 'skipped';
  executionTimeMs: number;
  output?: Record<string, unknown>;
  errorMessage?: string;
}

// ============================================
// Notifications
// ============================================

export type NotificationType =
  | 'task_assigned'
  | 'task_mentioned'
  | 'automation_executed'
  | 'automation_failed'
  | 'comment_reply'
  | 'due_date_reminder'
  | 'approval_request'
  | 'approval_completed'
  | 'billing_alert'
  | 'system_announcement'
  | 'member_invited'
  | 'member_joined'
  | 'workspace_shared';

export interface Notification {
  id: string;
  userId: string;
  organizationId: string;
  type: NotificationType;
  title: string;
  body: string;
  data: Record<string, unknown>;
  channels: ('in_app' | 'email' | 'push' | 'slack' | 'sms')[];
  readAt?: Date;
  clickedAt?: Date;
  createdAt: Date;
}

export interface NotificationPreference {
  userId: string;
  organizationId: string;
  type: NotificationType;
  channels: {
    in_app: boolean;
    email: boolean;
    push: boolean;
    slack: boolean;
  };
  digestFrequency: 'instant' | 'hourly' | 'daily' | 'weekly';
  quietHoursStart?: string;
  quietHoursEnd?: string;
  quietHoursTimezone?: string;
}

// ============================================
// Webhooks
// ============================================

export interface WebhookEndpoint {
  id: string;
  organizationId: string;
  url: string;
  secret: string;
  events: string[];
  active: boolean;
  createdAt: Date;
  lastDeliveredAt?: Date;
  failureCount: number;
}

export interface WebhookDelivery {
  id: string;
  webhookId: string;
  eventType: string;
  payload: Record<string, unknown>;
  status: 'pending' | 'delivered' | 'failed';
  responseStatus?: number;
  responseBody?: string;
  latencyMs?: number;
  attemptCount: number;
  createdAt: Date;
  deliveredAt?: Date;
}

// ============================================
// API Keys
// ============================================

export interface ApiKey {
  id: string;
  organizationId: string;
  name: string;
  keyPrefix: string;
  hashedKey: string;
  permissions: Permission[];
  lastUsedAt?: Date;
  expiresAt?: Date;
  createdAt: Date;
  createdBy: string;
  revokedAt?: Date;
}

// ============================================
// Audit Log
// ============================================

export interface AuditLogEntry {
  id: string;
  organizationId: string;
  userId: string;
  action: string;
  resourceType: string;
  resourceId: string;
  changes?: {
    field: string;
    oldValue: unknown;
    newValue: unknown;
  }[];
  metadata: {
    ipAddress: string;
    userAgent: string;
    apiKeyId?: string;
    sessionId?: string;
  };
  createdAt: Date;
}

// ============================================
// Analytics
// ============================================

export interface AutomationMetrics {
  totalRuns: number;
  successCount: number;
  failureCount: number;
  skipCount: number;
  averageExecutionTimeMs: number;
  topRules: { ruleId: string; ruleName: string; count: number }[];
  failureReasons: { reason: string; count: number }[];
  runsOverTime: { date: string; count: number }[];
}

export interface TaskMetrics {
  totalTasks: number;
  completedTasks: number;
  overdueTasks: number;
  averageCycleTimeHours: number;
  completionRate: number;
  tasksByStatus: Record<TaskStatus, number>;
  tasksByPriority: Record<TaskPriority, number>;
  tasksByAssignee: Record<string, number>;
}

// ============================================
// Search
// ============================================

export interface SearchResult {
  id: string;
  type: 'task' | 'automation' | 'comment' | 'workspace';
  title: string;
  description?: string;
  url: string;
  workspaceId?: string;
  updatedAt: Date;
  highlights?: string[];
}

export interface SavedSearch {
  id: string;
  userId: string;
  organizationId: string;
  name: string;
  query: string;
  filters: SearchFilters;
  createdAt: Date;
}

export interface SearchFilters {
  workspaces?: string[];
  types?: ('task' | 'automation' | 'comment' | 'workspace')[];
  status?: TaskStatus[];
  assignees?: string[];
  dateRange?: { from: Date; to: Date };
}

// ============================================
// UI State
// ============================================

export type ViewType = 'table' | 'kanban' | 'calendar' | 'timeline' | 'gallery';

export interface SavedView {
  id: string;
  workspaceId: string;
  userId: string;
  name: string;
  viewType: ViewType;
  filters: TaskFilters;
  sort: SortConfig;
  groupBy?: string;
  columnVisibility: Record<string, boolean>;
  isShared: boolean;
  sharedWith?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskFilters {
  status?: TaskStatus[];
  priority?: TaskPriority[];
  assignee?: string[];
  tags?: string[];
  dueDate?: { from?: Date; to?: Date };
  search?: string;
}

export interface SortConfig {
  field: string;
  direction: 'asc' | 'desc';
}

// ============================================
// Real-time Collaboration
// ============================================

export interface Presence {
  userId: string;
  workspaceId?: string;
  taskId?: string;
  status: 'online' | 'away' | 'offline';
  lastSeenAt: Date;
  currentView?: string;
}

export interface CursorPosition {
  userId: string;
  x: number;
  y: number;
  field?: string;
}

// ============================================
// Integrations
// ============================================

export interface Integration {
  id: string;
  organizationId: string;
  type: 'slack' | 'teams' | 'github' | 'gitlab' | 'google' | 'jira' | 'zapier';
  name: string;
  config: Record<string, unknown>;
  active: boolean;
  createdAt: Date;
  lastSyncAt?: Date;
}

// ============================================
// i18n
// ============================================

export type Language = 'en' | 'ar';

export interface I18nConfig {
  lng: Language;
  fallbackLng: Language;
  supportedLngs: Language[];
  interpolation: {
    escapeValue: boolean;
  };
}
