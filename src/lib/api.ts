import { TakeHomeAssignment, CreateAssignmentData, UpdateAssignmentData, AssignmentFilters } from '@/types';
import { mockAssignments } from './mockData';

// 模拟 API 延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// 本地存储键
const STORAGE_KEY = 'take-home-assignments';

// 获取本地存储数据
const getStoredAssignments = (): TakeHomeAssignment[] => {
  if (typeof window === 'undefined') return mockAssignments;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : mockAssignments;
  } catch {
    return mockAssignments;
  }
};

// 保存数据到本地存储
const saveAssignments = (assignments: TakeHomeAssignment[]): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
  } catch (error) {
    console.error('Failed to save assignments:', error);
  }
};

// 生成唯一 ID
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// 过滤作业
const filterAssignments = (assignments: TakeHomeAssignment[], filters: AssignmentFilters): TakeHomeAssignment[] => {
  return assignments.filter(assignment => {
    if (filters.status && assignment.status !== filters.status) return false;
    if (filters.type && assignment.type !== filters.type) return false;
    if (filters.difficulty && assignment.difficulty !== filters.difficulty) return false;
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch = 
        assignment.title.toLowerCase().includes(searchLower) ||
        assignment.description.toLowerCase().includes(searchLower) ||
        assignment.tags.some(tag => tag.toLowerCase().includes(searchLower));
      
      if (!matchesSearch) return false;
    }
    
    if (filters.dateRange) {
      const createdAt = new Date(assignment.createdAt);
      const start = new Date(filters.dateRange.start);
      const end = new Date(filters.dateRange.end);
      
      if (createdAt < start || createdAt > end) return false;
    }
    
    return true;
  });
};

// API 类
export class AssignmentAPI {
  // 获取所有作业
  static async getAllAssignments(filters?: AssignmentFilters): Promise<TakeHomeAssignment[]> {
    await delay(300); // 模拟网络延迟
    
    const assignments = getStoredAssignments();
    
    if (!filters) return assignments;
    
    return filterAssignments(assignments, filters);
  }
  
  // 根据 ID 获取作业
  static async getAssignmentById(id: string): Promise<TakeHomeAssignment | null> {
    await delay(200);
    
    const assignments = getStoredAssignments();
    return assignments.find(assignment => assignment.id === id) || null;
  }
  
  // 创建新作业
  static async createAssignment(data: CreateAssignmentData): Promise<TakeHomeAssignment> {
    await delay(500);
    
    const assignments = getStoredAssignments();
    const now = new Date().toISOString();
    
    const newAssignment: TakeHomeAssignment = {
      id: generateId(),
      ...data,
      status: 'draft',
      createdAt: now,
      updatedAt: now
    };
    
    assignments.push(newAssignment);
    saveAssignments(assignments);
    
    return newAssignment;
  }
  
  // 更新作业
  static async updateAssignment(id: string, data: UpdateAssignmentData): Promise<TakeHomeAssignment> {
    await delay(400);
    
    const assignments = getStoredAssignments();
    const index = assignments.findIndex(assignment => assignment.id === id);
    
    if (index === -1) {
      throw new Error('Assignment not found');
    }
    
    assignments[index] = {
      ...assignments[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    
    saveAssignments(assignments);
    return assignments[index];
  }
  
  // 删除作业
  static async deleteAssignment(id: string): Promise<void> {
    await delay(300);
    
    const assignments = getStoredAssignments();
    const filtered = assignments.filter(assignment => assignment.id !== id);
    
    if (filtered.length === assignments.length) {
      throw new Error('Assignment not found');
    }
    
    saveAssignments(filtered);
  }
  
  // 分配作业给候选人
  static async assignAssignment(id: string, candidateName: string): Promise<TakeHomeAssignment> {
    return this.updateAssignment(id, {
      status: 'assigned',
      assignedTo: candidateName
    });
  }
  
  // 获取统计信息
  static async getStatistics(): Promise<{
    total: number;
    byStatus: Record<string, number>;
    byType: Record<string, number>;
    byDifficulty: Record<string, number>;
  }> {
    await delay(200);
    
    const assignments = getStoredAssignments();
    
    const byStatus: Record<string, number> = {};
    const byType: Record<string, number> = {};
    const byDifficulty: Record<string, number> = {};
    
    assignments.forEach(assignment => {
      byStatus[assignment.status] = (byStatus[assignment.status] || 0) + 1;
      byType[assignment.type] = (byType[assignment.type] || 0) + 1;
      byDifficulty[assignment.difficulty] = (byDifficulty[assignment.difficulty] || 0) + 1;
    });
    
    return {
      total: assignments.length,
      byStatus,
      byType,
      byDifficulty
    };
  }
}
