import { useWorkspaceStore, useAuthStore } from '@/stores';
import type { Task, TaskStatus, TaskPriority } from '@/types';

export interface CreateTaskData {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  assigneeId?: string;
  dueDate?: Date;
  tags?: string[];
  customFields?: Record<string, unknown>;
  parentTaskId?: string;
}

type TenantScopedEntity = {
  tenantId?: string;
  tenant_id?: string;
  organizationId?: string;
  organization_id?: string;
};

type TenantScopeContext = {
  tenantId?: string;
  tenant_id?: string;
  organizationId?: string;
  organization_id?: string;
};

export function حارس_نطاق_المستأجر<T extends TenantScopedEntity>(
  entities: T[],
  context: TenantScopeContext
): T[] {
  const tenantId = context.tenantId ?? context.tenant_id;
  const organizationId = context.organizationId ?? context.organization_id;

  if (!tenantId || !organizationId) {
    throw new Error('Missing tenant scope');
  }

  return entities.filter((entity) => {
    const entityTenantId = entity.tenantId ?? entity.tenant_id;
    const entityOrganizationId = entity.organizationId ?? entity.organization_id;

    if (!entityTenantId || !entityOrganizationId) {
      throw new Error('Missing tenant identifiers');
    }

    return entityTenantId === tenantId && entityOrganizationId === organizationId;
  });
}

/**
 * إنشاء مهمة - Create a new task
 * @param data - Task data
 * @returns The created task
 */
export function إنشاء_مهمة(data: CreateTaskData): Task | null {
  const { currentOrganization } = useAuthStore.getState();
  const { currentWorkspace, addTask } = useWorkspaceStore.getState();

  if (!currentWorkspace || !currentOrganization) {
    console.error('No workspace or organization selected');
    return null;
  }

  const newTask: Task = {
    id: `task_${Date.now()}`,
    workspaceId: currentWorkspace.id,
    organizationId: currentOrganization.id,
    title: data.title,
    description: data.description || '',
    status: data.status || 'todo',
    priority: data.priority || 'medium',
    assigneeId: data.assigneeId,
    creatorId: 'current-user',
    dueDate: data.dueDate,
    completedAt: data.status === 'done' ? new Date() : undefined,
    tags: data.tags || [],
    customFields: data.customFields || {},
    parentTaskId: data.parentTaskId,
    position: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
    version: 1,
  };

  addTask(newTask);
  return newTask;
}

/**
 * تحديث مهمة - Update an existing task
 * @param taskId - Task ID
 * @param data - Partial task data to update
 */
export function تحديث_مهمة(taskId: string, data: Partial<CreateTaskData>): void {
  const { updateTask } = useWorkspaceStore.getState();
  
  const updateData: Partial<Task> = {
    ...data,
    updatedAt: new Date(),
  };

  if (data.status === 'done' && !data.dueDate) {
    updateData.completedAt = new Date();
  }

  updateTask(taskId, updateData);
}

/**
 * حذف مهمة - Delete a task
 * @param taskId - Task ID
 */
export function حذف_مهمة(taskId: string): void {
  const { deleteTask } = useWorkspaceStore.getState();
  deleteTask(taskId);
}

/**
 * نسخ مهمة - Duplicate a task
 * @param taskId - Task ID to duplicate
 * @returns The duplicated task
 */
export function نسخ_مهمة(taskId: string): Task | null {
  const { getTaskById } = useWorkspaceStore.getState();
  const task = getTaskById(taskId);
  
  if (!task) return null;

  return إنشاء_مهمة({
    title: `${task.title} (Copy)`,
    description: task.description,
    status: 'todo',
    priority: task.priority,
    assigneeId: task.assigneeId,
    dueDate: task.dueDate,
    tags: [...task.tags],
    customFields: { ...task.customFields },
  });
}

/**
 * أرشفة مهمة - Archive a task
 * @param taskId - Task ID
 */
export function أرشفة_مهمة(taskId: string): void {
  تحديث_مهمة(taskId, { status: 'archived' });
}

/**
 * إكمال مهمة - Mark task as completed
 * @param taskId - Task ID
 */
export function إكمال_مهمة(taskId: string): void {
  تحديث_مهمة(taskId, { status: 'done' });
}

/**
 * تعيين أولوية المهمة - Set task priority
 * @param taskId - Task ID
 * @param priority - Priority level
 */
export function تعيين_أولوية_المهمة(taskId: string, priority: TaskPriority): void {
  تحديث_مهمة(taskId, { priority });
}

/**
 * تعيين حالة المهمة - Set task status
 * @param taskId - Task ID
 * @param status - Task status
 */
export function تعيين_حالة_المهمة(taskId: string, status: TaskStatus): void {
  تحديث_مهمة(taskId, { status });
}

/**
 * تعيين موعد استحقاق المهمة - Set task due date
 * @param taskId - Task ID
 * @param dueDate - Due date
 */
export function تعيين_موعد_استحقاق(taskId: string, dueDate: Date): void {
  تحديث_مهمة(taskId, { dueDate });
}

/**
 * إضافة وسم للمهمة - Add tag to task
 * @param taskId - Task ID
 * @param tag - Tag to add
 */
export function إضافة_وسم(taskId: string, tag: string): void {
  const { getTaskById, updateTask } = useWorkspaceStore.getState();
  const task = getTaskById(taskId);
  
  if (task && !task.tags.includes(tag)) {
    updateTask(taskId, { 
      tags: [...task.tags, tag],
      updatedAt: new Date()
    });
  }
}

/**
 * إزالة وسم من المهمة - Remove tag from task
 * @param taskId - Task ID
 * @param tag - Tag to remove
 */
export function إزالة_وسم(taskId: string, tag: string): void {
  const { getTaskById, updateTask } = useWorkspaceStore.getState();
  const task = getTaskById(taskId);
  
  if (task) {
    updateTask(taskId, { 
      tags: task.tags.filter(t => t !== tag),
      updatedAt: new Date()
    });
  }
}

/**
 * تكليف مهمة - Assign task to user
 * @param taskId - Task ID
 * @param userId - User ID to assign
 */
export function تكليف_مهمة(taskId: string, userId: string): void {
  تحديث_مهمة(taskId, { assigneeId: userId });
}

/**
 * نقل مهمة إلى مساحة عمل - Move task to workspace
 * @param taskId - Task ID
 * @param workspaceId - Target workspace ID
 */
export function نقل_مهمة(taskId: string, workspaceId: string): void {
  const { updateTask } = useWorkspaceStore.getState();
  updateTask(taskId, { 
    workspaceId,
    updatedAt: new Date()
  });
}

// English aliases for international use
export function createTask(data: CreateTaskData): Task | null {
  return إنشاء_مهمة(data);
}
export const updateTask = تحديث_مهمة;
export const deleteTask = حذف_مهمة;
export const duplicateTask = نسخ_مهمة;
export const archiveTask = أرشفة_مهمة;
export const completeTask = إكمال_مهمة;
export const setTaskPriority = تعيين_أولوية_المهمة;
export const setTaskStatus = تعيين_حالة_المهمة;
export const setTaskDueDate = تعيين_موعد_استحقاق;
export const addTaskTag = إضافة_وسم;
export const removeTaskTag = إزالة_وسم;
export const assignTask = تكليف_مهمة;
export const moveTask = نقل_مهمة;
export const tenantScopeGuard = حارس_نطاق_المستأجر;
