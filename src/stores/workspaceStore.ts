import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Workspace, Task, ViewType, TaskFilters, SortConfig, SavedView } from '@/types';

interface WorkspaceState {
  workspaces: Workspace[];
  currentWorkspace: Workspace | null;
  tasks: Task[];
  views: SavedView[];
  currentView: ViewType;
  filters: TaskFilters;
  sort: SortConfig;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setWorkspaces: (workspaces: Workspace[]) => void;
  setCurrentWorkspace: (workspace: Workspace | null) => void;
  addWorkspace: (workspace: Workspace) => void;
  updateWorkspace: (id: string, data: Partial<Workspace>) => void;
  deleteWorkspace: (id: string) => void;
  
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (id: string, data: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  bulkUpdateTasks: (ids: string[], data: Partial<Task>) => void;
  
  setViews: (views: SavedView[]) => void;
  addView: (view: SavedView) => void;
  setCurrentView: (view: ViewType) => void;
  setFilters: (filters: TaskFilters) => void;
  setSort: (sort: SortConfig) => void;
  
  // Computed
  getFilteredTasks: () => Task[];
  getSortedTasks: () => Task[];
  getTaskById: (id: string) => Task | undefined;
  getTasksByStatus: (status: string) => Task[];
  
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set, get) => ({
      workspaces: [],
      currentWorkspace: null,
      tasks: [],
      views: [],
      currentView: 'table',
      filters: {},
      sort: { field: 'createdAt', direction: 'desc' },
      isLoading: false,
      error: null,

      setWorkspaces: (workspaces) => set({ workspaces }),
      setCurrentWorkspace: (workspace) => set({ currentWorkspace: workspace }),
      
      addWorkspace: (workspace) => {
        set(state => ({ workspaces: [...state.workspaces, workspace] }));
      },
      
      updateWorkspace: (id, data) => {
        set(state => ({
          workspaces: state.workspaces.map(w => 
            w.id === id ? { ...w, ...data } : w
          )
        }));
      },
      
      deleteWorkspace: (id) => {
        set(state => ({
          workspaces: state.workspaces.filter(w => w.id !== id)
        }));
      },

      setTasks: (tasks) => set({ tasks }),
      
      addTask: (task) => {
        set(state => ({ tasks: [...state.tasks, task] }));
      },
      
      updateTask: (id, data) => {
        set(state => ({
          tasks: state.tasks.map(t => 
            t.id === id ? { ...t, ...data, updatedAt: new Date() } : t
          )
        }));
      },
      
      deleteTask: (id) => {
        set(state => ({
          tasks: state.tasks.filter(t => t.id !== id)
        }));
      },
      
      bulkUpdateTasks: (ids, data) => {
        set(state => ({
          tasks: state.tasks.map(t => 
            ids.includes(t.id) ? { ...t, ...data, updatedAt: new Date() } : t
          )
        }));
      },

      setViews: (views) => set({ views }),
      addView: (view) => {
        set(state => ({ views: [...state.views, view] }));
      },
      setCurrentView: (view) => set({ currentView: view }),
      setFilters: (filters) => set({ filters }),
      setSort: (sort) => set({ sort }),

      getFilteredTasks: () => {
        const { tasks, filters } = get();
        return tasks.filter(task => {
          if (filters.status?.length && !filters.status.includes(task.status)) return false;
          if (filters.priority?.length && !filters.priority.includes(task.priority)) return false;
          if (filters.assignee?.length && !filters.assignee.includes(task.assigneeId || '')) return false;
          if (filters.tags?.length && !filters.tags.some(tag => task.tags.includes(tag))) return false;
          if (filters.dueDate?.from && task.dueDate && new Date(task.dueDate) < filters.dueDate.from) return false;
          if (filters.dueDate?.to && task.dueDate && new Date(task.dueDate) > filters.dueDate.to) return false;
          if (filters.search && !task.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
          return true;
        });
      },

      getSortedTasks: () => {
        const filtered = get().getFilteredTasks();
        const { sort } = get();
        
        return [...filtered].sort((a, b) => {
          const aVal: unknown = a[sort.field as keyof Task];
          const bVal: unknown = b[sort.field as keyof Task];
          
          if (aVal instanceof Date && bVal instanceof Date) {
            return sort.direction === 'asc' 
              ? aVal.getTime() - bVal.getTime()
              : bVal.getTime() - aVal.getTime();
          }
          
          if (typeof aVal === 'string' && typeof bVal === 'string') {
            return sort.direction === 'asc'
              ? aVal.localeCompare(bVal)
              : bVal.localeCompare(aVal);
          }

          if (typeof aVal === 'number' && typeof bVal === 'number') {
            return sort.direction === 'asc'
              ? aVal - bVal
              : bVal - aVal;
          }
          
          if (aVal === undefined || aVal === null) return sort.direction === 'asc' ? -1 : 1;
          if (bVal === undefined || bVal === null) return sort.direction === 'asc' ? 1 : -1;
          
          if (aVal === bVal) return 0;
          if (sort.direction === 'asc') {
            return aVal > bVal ? 1 : -1;
          }
          return aVal < bVal ? 1 : -1;
        });
      },

      getTaskById: (id) => get().tasks.find(t => t.id === id),
      
      getTasksByStatus: (status) => get().tasks.filter(t => t.status === status),

      setIsLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error })
    }),
    {
      name: 'workspace-storage',
      partialize: (state) => ({
        currentView: state.currentView,
        filters: state.filters,
        sort: state.sort
      })
    }
  )
);
