import { TakeHomeAssignment } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { 
  PencilIcon, 
  TrashIcon, 
  UserIcon,
  CalendarIcon,
  ClockIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

interface AssignmentCardProps {
  assignment: TakeHomeAssignment;
  onEdit: (assignment: TakeHomeAssignment) => void;
  onDelete: (id: string) => void;
  onAssign: (assignment: TakeHomeAssignment) => void;
}

export function AssignmentCard({ 
  assignment, 
  onEdit, 
  onDelete, 
  onAssign 
}: AssignmentCardProps) {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'active': return 'success';
      case 'assigned': return 'info';
      case 'completed': return 'default';
      case 'archived': return 'warning';
      default: return 'default';
    }
  };

  const getTypeVariant = (type: string) => {
    switch (type) {
      case 'frontend': return 'info';
      case 'backend': return 'success';
      case 'fullstack': return 'default';
      case 'algorithm': return 'warning';
      case 'system-design': return 'error';
      default: return 'default';
    }
  };

  const getDifficultyVariant = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'success';
      case 'intermediate': return 'warning';
      case 'advanced': return 'error';
      case 'expert': return 'error';
      default: return 'default';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="p-6">
        {/* 头部信息 */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {assignment.title}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-2">
              {assignment.description}
            </p>
          </div>
        </div>

        {/* 标签和状态 */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant={getStatusVariant(assignment.status)} size="sm">
            {assignment.status === 'draft' && '草稿'}
            {assignment.status === 'active' && '活跃'}
            {assignment.status === 'assigned' && '已分配'}
            {assignment.status === 'completed' && '已完成'}
            {assignment.status === 'archived' && '已归档'}
          </Badge>
          <Badge variant={getTypeVariant(assignment.type)} size="sm">
            {assignment.type === 'frontend' && '前端'}
            {assignment.type === 'backend' && '后端'}
            {assignment.type === 'fullstack' && '全栈'}
            {assignment.type === 'algorithm' && '算法'}
            {assignment.type === 'system-design' && '系统设计'}
            {assignment.type === 'other' && '其他'}
          </Badge>
          <Badge variant={getDifficultyVariant(assignment.difficulty)} size="sm">
            {assignment.difficulty === 'beginner' && '初级'}
            {assignment.difficulty === 'intermediate' && '中级'}
            {assignment.difficulty === 'advanced' && '高级'}
            {assignment.difficulty === 'expert' && '专家'}
          </Badge>
        </div>

        {/* 详细信息 */}
        <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <ClockIcon className="h-4 w-4" />
            <span>预计 {assignment.estimatedHours} 小时</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4" />
            <span>
              {assignment.dueDate 
                ? `截止: ${format(new Date(assignment.dueDate), 'MM/dd', { locale: zhCN })}`
                : '无截止日期'
              }
            </span>
          </div>
        </div>

        {/* 标签 */}
        {assignment.tags.length > 0 && (
          <div className="flex items-center gap-2 mb-4">
            <TagIcon className="h-4 w-4 text-gray-400" />
            <div className="flex flex-wrap gap-1">
              {assignment.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 分配信息 */}
        {assignment.assignedTo && (
          <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
            <UserIcon className="h-4 w-4" />
            <span>已分配给: {assignment.assignedTo}</span>
          </div>
        )}

        {/* 操作按钮 */}
        <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(assignment)}
            className="flex-1"
          >
            <PencilIcon className="h-4 w-4 mr-1" />
            编辑
          </Button>
          
          {assignment.status === 'active' && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onAssign(assignment)}
              className="flex-1"
            >
              <UserIcon className="h-4 w-4 mr-1" />
              分配
            </Button>
          )}
          
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(assignment.id)}
          >
            <TrashIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
