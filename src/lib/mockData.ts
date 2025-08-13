import { TakeHomeAssignment } from '@/types';

export const mockAssignments: TakeHomeAssignment[] = [
  {
    id: '1',
    title: 'React 组件库开发',
    description: '开发一个可复用的 React 组件库，包含按钮、输入框、模态框等基础组件。要求支持 TypeScript 和主题切换。',
    status: 'active',
    type: 'frontend',
    difficulty: 'intermediate',
    estimatedHours: 8,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    dueDate: '2024-01-22T23:59:59Z',
    tags: ['React', 'TypeScript', '组件库', 'UI/UX']
  },
  {
    id: '2',
    title: 'Node.js 微服务架构',
    description: '设计并实现一个基于 Node.js 的微服务架构，包含用户认证、数据存储和 API 网关。使用 Docker 容器化部署。',
    status: 'assigned',
    type: 'backend',
    difficulty: 'advanced',
    estimatedHours: 16,
    createdAt: '2024-01-10T14:30:00Z',
    updatedAt: '2024-01-12T09:15:00Z',
    dueDate: '2024-01-25T23:59:59Z',
    assignedTo: '张三',
    tags: ['Node.js', '微服务', 'Docker', '架构设计']
  },
  {
    id: '3',
    title: '算法优化挑战',
    description: '实现一个高效的排序算法，要求时间复杂度为 O(n log n)，空间复杂度为 O(1)。需要包含单元测试和性能分析。',
    status: 'completed',
    type: 'algorithm',
    difficulty: 'intermediate',
    estimatedHours: 6,
    createdAt: '2024-01-08T16:45:00Z',
    updatedAt: '2024-01-14T11:20:00Z',
    dueDate: '2024-01-18T23:59:59Z',
    assignedTo: '李四',
    tags: ['算法', '性能优化', '单元测试']
  },
  {
    id: '4',
    title: '全栈电商应用',
    description: '构建一个完整的电商应用，包含前端界面、后端 API、数据库设计和支付集成。使用现代技术栈如 Next.js、Prisma、Stripe。',
    status: 'draft',
    type: 'fullstack',
    difficulty: 'expert',
    estimatedHours: 24,
    createdAt: '2024-01-20T08:00:00Z',
    updatedAt: '2024-01-20T08:00:00Z',
    tags: ['Next.js', '全栈', '电商', '支付集成']
  },
  {
    id: '5',
    title: '系统设计：社交媒体平台',
    description: '设计一个支持百万用户的社交媒体平台架构，考虑高并发、数据一致性、缓存策略和扩展性。',
    status: 'active',
    type: 'system-design',
    difficulty: 'expert',
    estimatedHours: 12,
    createdAt: '2024-01-18T13:20:00Z',
    updatedAt: '2024-01-18T13:20:00Z',
    dueDate: '2024-01-28T23:59:59Z',
    tags: ['系统设计', '高并发', '架构', '扩展性']
  }
];

export const assignmentStatuses = [
  { value: 'draft', label: '草稿', color: 'bg-gray-100 text-gray-800' },
  { value: 'active', label: '活跃', color: 'bg-green-100 text-green-800' },
  { value: 'assigned', label: '已分配', color: 'bg-blue-100 text-blue-800' },
  { value: 'completed', label: '已完成', color: 'bg-purple-100 text-purple-800' },
  { value: 'archived', label: '已归档', color: 'bg-yellow-100 text-yellow-800' }
];

export const assignmentTypes = [
  { value: 'frontend', label: '前端', color: 'bg-blue-100 text-blue-800' },
  { value: 'backend', label: '后端', color: 'bg-green-100 text-green-800' },
  { value: 'fullstack', label: '全栈', color: 'bg-purple-100 text-purple-800' },
  { value: 'algorithm', label: '算法', color: 'bg-orange-100 text-orange-800' },
  { value: 'system-design', label: '系统设计', color: 'bg-red-100 text-red-800' },
  { value: 'other', label: '其他', color: 'bg-gray-100 text-gray-800' }
];

export const difficultyLevels = [
  { value: 'beginner', label: '初级', color: 'bg-green-100 text-green-800' },
  { value: 'intermediate', label: '中级', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'advanced', label: '高级', color: 'bg-orange-100 text-orange-800' },
  { value: 'expert', label: '专家', color: 'bg-red-100 text-red-800' }
];
