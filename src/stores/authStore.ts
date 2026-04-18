import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Organization, OrganizationMembership, Session } from '@/types';

interface AuthState {
  user: User | null;
  organizations: Organization[];
  currentOrganization: Organization | null;
  memberships: OrganizationMembership[];
  session: Session | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUser: (user: User | null) => void;
  setOrganizations: (organizations: Organization[]) => void;
  setCurrentOrganization: (organization: Organization | null) => void;
  setMemberships: (memberships: OrganizationMembership[]) => void;
  setSession: (session: Session | null) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Computed
  getUserRole: (orgId: string) => string | null;
  hasPermission: (permission: string) => boolean;
  
  // Auth actions
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  switchOrganization: (orgId: string) => void;
  updateUser: (data: Partial<User>) => void;
}

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      organizations: [],
      currentOrganization: null,
      memberships: [],
      session: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setOrganizations: (organizations) => set({ organizations }),
      setCurrentOrganization: (organization) => set({ currentOrganization: organization }),
      setMemberships: (memberships) => set({ memberships }),
      setSession: (session) => set({ session }),
      setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setIsLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),

      getUserRole: (orgId) => {
        const membership = get().memberships.find(m => m.organizationId === orgId);
        return membership?.role || null;
      },

      hasPermission: (permission) => {
        const { currentOrganization, memberships } = get();
        if (!currentOrganization) return false;
        
        const membership = memberships.find(m => m.organizationId === currentOrganization.id);
        if (!membership) return false;
        
        // Owner has all permissions
        if (membership.role === 'owner') return true;
        
        // Admin has most permissions
        if (membership.role === 'admin') {
          const restrictedPermissions = ['billing_manage', 'delete_organization'];
          return !restrictedPermissions.includes(permission);
        }
        
        // Member has standard permissions
        if (membership.role === 'member') {
          const memberPermissions = [
            'tasks_create', 'tasks_read', 'tasks_update', 'tasks_delete', 'tasks_assign',
            'automations_create', 'automations_read', 'automations_update', 'automations_execute',
            'comments_create', 'comments_read', 'attachments_create', 'attachments_read'
          ];
          return memberPermissions.includes(permission);
        }
        
        // Viewer has read-only permissions
        if (membership.role === 'viewer') {
          const viewerPermissions = ['tasks_read', 'automations_read', 'comments_read', 'attachments_read'];
          return viewerPermissions.includes(permission);
        }
        
        return false;
      },

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          if (!password) {
            throw new Error('Invalid credentials');
          }
          
          // Mock successful login
          const mockUser: User = {
            id: '1',
            email,
            firstName: 'John',
            lastName: 'Doe',
            emailVerified: true,
            mfaEnabled: false,
            status: 'active',
            createdAt: new Date(),
            preferredLanguage: 'ar'
          };
          
          const mockOrg: Organization = {
            id: '1',
            name: 'Acme Corp',
            slug: 'acme-corp',
            ownerId: '1',
            plan: 'professional',
            settings: {
              timezone: 'UTC',
              locale: 'ar',
              dateFormat: 'DD/MM/YYYY',
              defaultColumns: [],
              dataRetentionDays: 90,
              maxAutomationRulesPerWorkspace: 500,
              enforceSSO: false
            },
            branding: {},
            createdAt: new Date(),
            updatedAt: new Date()
          };
          
          const mockMembership: OrganizationMembership = {
            id: '1',
            userId: '1',
            organizationId: '1',
            role: 'owner',
            joinedAt: new Date(),
            status: 'active'
          };
          
          set({
            user: mockUser,
            organizations: [mockOrg],
            currentOrganization: mockOrg,
            memberships: [mockMembership],
            isAuthenticated: true,
            isLoading: false
          });
        } catch {
          set({ error: 'Invalid credentials', isLoading: false });
        }
      },

      register: async (data) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          const mockUser: User = {
            id: '1',
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
            emailVerified: false,
            mfaEnabled: false,
            status: 'active',
            createdAt: new Date(),
            preferredLanguage: 'ar'
          };
          
          set({ user: mockUser, isAuthenticated: true, isLoading: false });
        } catch {
          set({ error: 'Registration failed', isLoading: false });
        }
      },

      logout: () => {
        set({
          user: null,
          organizations: [],
          currentOrganization: null,
          memberships: [],
          session: null,
          isAuthenticated: false
        });
      },

      switchOrganization: (orgId) => {
        const org = get().organizations.find(o => o.id === orgId);
        if (org) {
          set({ currentOrganization: org });
        }
      },

      updateUser: (data) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...data } });
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        organizations: state.organizations,
        currentOrganization: state.currentOrganization,
        memberships: state.memberships,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);
