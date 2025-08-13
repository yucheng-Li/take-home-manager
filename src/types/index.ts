export interface TakeHomeAssignment {
  id: string;
  title: string;
  description: string;
  status: AssignmentStatus;
  type: AssignmentType;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  createdAt: string;
  updatedAt: string;
  dueDate?: string;
  assignedTo?: string;
  tags: string[];
}

export type AssignmentStatus = 'draft' | 'active' | 'assigned' | 'completed' | 'archived';

export type AssignmentType = 'frontend' | 'backend' | 'fullstack' | 'algorithm' | 'system-design' | 'other';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface AssignmentFilters {
  status?: AssignmentStatus;
  type?: AssignmentType;
  difficulty?: DifficultyLevel;
  search?: string;
  dateRange?: {
    start: string;
    end: string;
  };
}

export interface CreateAssignmentData {
  title: string;
  description: string;
  type: AssignmentType;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  dueDate?: string;
  tags: string[];
}

export interface UpdateAssignmentData extends Partial<CreateAssignmentData> {
  status?: AssignmentStatus;
  assignedTo?: string;
}
