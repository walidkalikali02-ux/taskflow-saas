import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AutomationRule, AutomationLog, TriggerType, ConditionGroup, ActionConfig } from '@/types';

interface AutomationState {
  rules: AutomationRule[];
  logs: AutomationLog[];
  selectedRule: AutomationRule | null;
  isLoading: boolean;
  error: string | null;
  executionStats: {
    totalRuns: number;
    successCount: number;
    failureCount: number;
    averageExecutionTime: number;
  };
  
  // Actions
  setRules: (rules: AutomationRule[]) => void;
  setSelectedRule: (rule: AutomationRule | null) => void;
  addRule: (rule: AutomationRule) => void;
  updateRule: (id: string, data: Partial<AutomationRule>) => void;
  deleteRule: (id: string) => void;
  duplicateRule: (id: string) => void;
  enableRule: (id: string) => void;
  disableRule: (id: string) => void;
  
  setLogs: (logs: AutomationLog[]) => void;
  addLog: (log: AutomationLog) => void;
  clearLogs: (ruleId?: string) => void;
  
  // Template helpers
  createFromTemplate: (template: AutomationTemplate) => AutomationRule;
  
  // Execution
  executeRule: (ruleId: string, context: Record<string, unknown>) => Promise<AutomationLog>;
  testRule: (ruleId: string, sampleData: Record<string, unknown>) => Promise<AutomationLog>;
  
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

interface AutomationTemplate {
  name: string;
  description: string;
  trigger: TriggerType;
  conditions: ConditionGroup;
  actions: ActionConfig[];
  category: string;
}

export const useAutomationStore = create<AutomationState>()(
  persist(
    (set, get) => ({
      rules: [],
      logs: [],
      selectedRule: null,
      isLoading: false,
      error: null,
      executionStats: {
        totalRuns: 0,
        successCount: 0,
        failureCount: 0,
        averageExecutionTime: 0
      },

      setRules: (rules) => set({ rules }),
      setSelectedRule: (rule) => set({ selectedRule: rule }),
      
      addRule: (rule) => {
        set(state => ({ rules: [...state.rules, rule] }));
      },
      
      updateRule: (id, data) => {
        set(state => ({
          rules: state.rules.map(r => 
            r.id === id ? { ...r, ...data, updatedAt: new Date() } : r
          )
        }));
      },
      
      deleteRule: (id) => {
        set(state => ({
          rules: state.rules.filter(r => r.id !== id)
        }));
      },
      
      duplicateRule: (id) => {
        const rule = get().rules.find(r => r.id === id);
        if (rule) {
          const newRule: AutomationRule = {
            ...rule,
            id: `rule_${Date.now()}`,
            name: `${rule.name} (Copy)`,
            enabled: false,
            executionCount: 0,
            createdAt: new Date(),
            updatedAt: new Date()
          };
          set(state => ({ rules: [...state.rules, newRule] }));
        }
      },
      
      enableRule: (id) => {
        get().updateRule(id, { enabled: true });
      },
      
      disableRule: (id) => {
        get().updateRule(id, { enabled: false });
      },

      setLogs: (logs) => set({ logs }),
      
      addLog: (log) => {
        set(state => ({ 
          logs: [log, ...state.logs].slice(0, 1000) // Keep last 1000 logs
        }));
      },
      
      clearLogs: (ruleId) => {
        if (ruleId) {
          set(state => ({
            logs: state.logs.filter(l => l.ruleId !== ruleId)
          }));
        } else {
          set({ logs: [] });
        }
      },

      createFromTemplate: (template) => {
        const newRule: AutomationRule = {
          id: `rule_${Date.now()}`,
          workspaceId: '', // To be set by caller
          organizationId: '', // To be set by caller
          name: template.name,
          description: template.description,
          enabled: false,
          trigger: { type: template.trigger, config: {} },
          conditions: template.conditions,
          actions: template.actions,
          priority: 0,
          category: template.category,
          version: 1,
          createdBy: '', // To be set by caller
          createdAt: new Date(),
          updatedAt: new Date(),
          executionCount: 0
        };
        return newRule;
      },

      executeRule: async (ruleId, context) => {
        const rule = get().rules.find(r => r.id === ruleId);
        if (!rule) throw new Error('Rule not found');
        
        const startTime = Date.now();
        
        try {
          // Simulate rule execution
          await new Promise(resolve => setTimeout(resolve, 100));
          
          const log: AutomationLog = {
            id: `log_${Date.now()}`,
            ruleId,
            organizationId: rule.organizationId,
            triggerEvent: rule.trigger.type,
            status: 'success',
            executedAt: new Date(),
            executionTimeMs: Date.now() - startTime,
            inputData: context,
            outputData: { result: 'success' },
            actionResults: rule.actions.map((action, index) => ({
              actionIndex: index,
              actionType: action.type,
              status: 'success',
              executionTimeMs: 50
            }))
          };
          
          get().addLog(log);
          get().updateRule(ruleId, { 
            lastExecutedAt: new Date(),
            executionCount: rule.executionCount + 1
          });
          
          return log;
        } catch (error) {
          const log: AutomationLog = {
            id: `log_${Date.now()}`,
            ruleId,
            organizationId: rule.organizationId,
            triggerEvent: rule.trigger.type,
            status: 'failed',
            executedAt: new Date(),
            executionTimeMs: Date.now() - startTime,
            inputData: context,
            errorMessage: error instanceof Error ? error.message : 'Unknown error',
            actionResults: []
          };
          
          get().addLog(log);
          return log;
        }
      },

      testRule: async (ruleId, sampleData) => {
        // Similar to execute but with dry-run flag
        return get().executeRule(ruleId, { ...sampleData, _test: true });
      },

      setIsLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error })
    }),
    {
      name: 'automation-storage',
      partialize: (state) => ({
        rules: state.rules,
        executionStats: state.executionStats
      })
    }
  )
);

// Predefined automation templates
export const automationTemplates: AutomationTemplate[] = [
  {
    name: 'Send Email on High Priority Task',
    description: 'Automatically send an email when a high priority task is created',
    trigger: 'task_created',
    conditions: {
      operator: 'and',
      conditions: [
        { field: 'priority', operator: 'equals', value: 'high' }
      ]
    },
    actions: [
      { type: 'send_email', config: { subject: 'High Priority Task Created', template: 'high_priority' } }
    ],
    category: 'notifications'
  },
  {
    name: 'Move Completed Tasks to Archive',
    description: 'Automatically archive tasks when marked as done',
    trigger: 'task_updated',
    conditions: {
      operator: 'and',
      conditions: [
        { field: 'status', operator: 'equals', value: 'done' }
      ]
    },
    actions: [
      { type: 'update_field', config: { field: 'status', value: 'archived' } },
      { type: 'delay', config: { duration: 7, unit: 'days' } },
      { type: 'tag_add', config: { tag: 'auto-archived' } }
    ],
    category: 'task_management'
  },
  {
    name: 'Escalate Overdue Tasks',
    description: 'Notify manager when tasks become overdue',
    trigger: 'task_overdue',
    conditions: {
      operator: 'and',
      conditions: [
        { field: 'priority', operator: 'in_list', value: ['high', 'urgent'] }
      ]
    },
    actions: [
      { type: 'escalate', config: { to: 'manager', message: 'Task is overdue' } },
      { type: 'send_slack_message', config: { channel: '#alerts', message: 'Overdue task requires attention' } },
      { type: 'tag_add', config: { tag: 'escalated' } }
    ],
    category: 'escalation'
  },
  {
    name: 'Auto-Assign Based on Tags',
    description: 'Automatically assign tasks to team members based on tags',
    trigger: 'task_created',
    conditions: {
      operator: 'and',
      conditions: [
        { field: 'tags', operator: 'has_any_value' }
      ]
    },
    actions: [
      { type: 'update_field', config: { field: 'assigneeId', value: 'auto' } }
    ],
    category: 'task_management'
  },
  {
    name: 'Daily Digest Email',
    description: 'Send a daily summary of tasks due today',
    trigger: 'recurring_schedule',
    conditions: {
      operator: 'and',
      conditions: []
    },
    actions: [
      { type: 'send_email', config: { subject: 'Daily Task Digest', template: 'daily_digest' } }
    ],
    category: 'notifications'
  }
];
