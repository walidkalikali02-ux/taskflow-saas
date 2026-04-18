import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Notification, NotificationPreference, NotificationType } from '@/types';

interface NotificationState {
  notifications: Notification[];
  preferences: NotificationPreference[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAll: () => void;
  
  // Preferences
  setPreferences: (preferences: NotificationPreference[]) => void;
  updatePreference: (type: NotificationType, data: Partial<NotificationPreference>) => void;
  
  // Computed
  getUnreadCount: () => number;
  getNotificationsByType: (type: NotificationType) => Notification[];
  getRecentNotifications: (limit?: number) => Notification[];
  
  // WebSocket simulation
  simulateIncomingNotification: (type: NotificationType, data: Record<string, unknown>) => void;
  
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

const defaultPreferences: NotificationPreference[] = [
  {
    userId: '',
    organizationId: '',
    type: 'task_assigned',
    channels: { in_app: true, email: true, push: true, slack: false },
    digestFrequency: 'instant'
  },
  {
    userId: '',
    organizationId: '',
    type: 'automation_failed',
    channels: { in_app: true, email: true, push: true, slack: true },
    digestFrequency: 'instant'
  },
  {
    userId: '',
    organizationId: '',
    type: 'due_date_reminder',
    channels: { in_app: true, email: true, push: false, slack: false },
    digestFrequency: 'daily'
  }
];

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: [],
      preferences: defaultPreferences,
      unreadCount: 0,
      isLoading: false,
      error: null,

      setNotifications: (notifications) => {
        set({ 
          notifications,
          unreadCount: notifications.filter(n => !n.readAt).length
        });
      },
      
      addNotification: (notification) => {
        set(state => ({
          notifications: [notification, ...state.notifications].slice(0, 100),
          unreadCount: state.unreadCount + 1
        }));
      },
      
      markAsRead: (id) => {
        set(state => ({
          notifications: state.notifications.map(n =>
            n.id === id ? { ...n, readAt: new Date() } : n
          ),
          unreadCount: Math.max(0, state.unreadCount - 1)
        }));
      },
      
      markAllAsRead: () => {
        set(state => ({
          notifications: state.notifications.map(n =>
            n.readAt ? n : { ...n, readAt: new Date() }
          ),
          unreadCount: 0
        }));
      },
      
      deleteNotification: (id) => {
        set(state => {
          const notification = state.notifications.find(n => n.id === id);
          return {
            notifications: state.notifications.filter(n => n.id !== id),
            unreadCount: notification && !notification.readAt 
              ? Math.max(0, state.unreadCount - 1)
              : state.unreadCount
          };
        });
      },
      
      clearAll: () => {
        set({ notifications: [], unreadCount: 0 });
      },

      setPreferences: (preferences) => set({ preferences }),
      
      updatePreference: (type, data) => {
        set(state => ({
          preferences: state.preferences.map(p =>
            p.type === type ? { ...p, ...data } : p
          )
        }));
      },

      getUnreadCount: () => get().notifications.filter(n => !n.readAt).length,
      
      getNotificationsByType: (type) => {
        return get().notifications.filter(n => n.type === type);
      },
      
      getRecentNotifications: (limit = 10) => {
        return get().notifications.slice(0, limit);
      },

      simulateIncomingNotification: (type, data) => {
        const payload = data as {
          userId?: string;
          organizationId?: string;
          message?: string;
        };
        const titles: Record<NotificationType, string> = {
          task_assigned: 'New Task Assigned',
          task_mentioned: 'You were mentioned',
          automation_executed: 'Automation Executed',
          automation_failed: 'Automation Failed',
          comment_reply: 'New Comment Reply',
          due_date_reminder: 'Due Date Reminder',
          approval_request: 'Approval Requested',
          approval_completed: 'Approval Completed',
          billing_alert: 'Billing Alert',
          system_announcement: 'System Announcement',
          member_invited: 'Member Invited',
          member_joined: 'Member Joined',
          workspace_shared: 'Workspace Shared'
        };

        const notification: Notification = {
          id: `notif_${Date.now()}`,
          userId: payload.userId || '',
          organizationId: payload.organizationId || '',
          type,
          title: titles[type] || 'Notification',
          body: payload.message || '',
          data,
          channels: ['in_app'],
          createdAt: new Date()
        };

        get().addNotification(notification);
      },

      setIsLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error })
    }),
    {
      name: 'notification-storage',
      partialize: (state) => ({
        preferences: state.preferences
      })
    }
  )
);
