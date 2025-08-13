'use client';

import { useState, useEffect } from 'react';
import { TakeHomeAssignment, AssignmentFilters } from '@/types';
import { AssignmentAPI } from '@/lib/api';
import { Statistics } from '@/components/Statistics';
import { AssignmentFiltersComponent } from '@/components/AssignmentFilters';
import { AssignmentCard } from '@/components/AssignmentCard';
import { AssignmentModal } from '@/components/AssignmentModal';
import { Button } from '@/components/ui/Button';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function HomePage() {
  const [assignments, setAssignments] = useState<TakeHomeAssignment[]>([]);
  const [filteredAssignments, setFilteredAssignments] = useState<TakeHomeAssignment[]>([]);
  const [filters, setFilters] = useState<AssignmentFilters>({});
  const [loading, setLoading] = useState(true);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: 'create' | 'edit' | 'assign';
    assignment?: TakeHomeAssignment;
  }>({
    isOpen: false,
    mode: 'create'
  });

  // 获取作业列表
  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const data = await AssignmentAPI.getAllAssignments(filters);
      setAssignments(data);
      setFilteredAssignments(data);
    } catch (error) {
      console.error('Failed to fetch assignments:', error);
      alert('获取作业列表失败');
    } finally {
      setLoading(false);
    }
  };

  // 应用过滤器
  const applyFilters = async () => {
    try {
      setLoading(true);
      const data = await AssignmentAPI.getAllAssignments(filters);
      setFilteredAssignments(data);
    } catch (error) {
      console.error('Failed to apply filters:', error);
      alert('应用过滤器失败');
    } finally {
      setLoading(false);
    }
  };

  // 清除过滤器
  const clearFilters = () => {
    setFilters({});
    fetchAssignments();
  };

  // 处理过滤器变化
  const handleFiltersChange = (newFilters: AssignmentFilters) => {
    setFilters(newFilters);
  };

  // 打开模态框
  const openModal = (mode: 'create' | 'edit' | 'assign', assignment?: TakeHomeAssignment) => {
    setModalState({
      isOpen: true,
      mode,
      assignment
    });
  };

  // 关闭模态框
  const closeModal = () => {
    setModalState({
      isOpen: false,
      mode: 'create'
    });
  };

  // 处理成功操作
  const handleSuccess = () => {
    fetchAssignments();
  };

  // 编辑作业
  const handleEdit = (assignment: TakeHomeAssignment) => {
    openModal('edit', assignment);
  };

  // 删除作业
  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个作业吗？此操作不可撤销。')) {
      return;
    }

    try {
      await AssignmentAPI.deleteAssignment(id);
      handleSuccess();
    } catch (error) {
      console.error('Failed to delete assignment:', error);
      alert('删除失败，请重试');
    }
  };

  // 分配作业
  const handleAssign = (assignment: TakeHomeAssignment) => {
    openModal('assign', assignment);
  };

  // 初始加载
  useEffect(() => {
    fetchAssignments();
  }, []);

  // 过滤器变化时重新应用
  useEffect(() => {
    if (Object.keys(filters).length > 0) {
      applyFilters();
    }
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            家庭作业管理系统
          </h1>
          <p className="text-gray-600">
            管理和分配编程任务给求职者，跟踪进度和评估结果
          </p>
        </div>

        {/* 统计信息 */}
        <Statistics />

        {/* 操作栏 */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            作业列表 ({filteredAssignments.length})
          </h2>
          <Button
            onClick={() => openModal('create')}
            className="flex items-center gap-2"
          >
            <PlusIcon className="h-5 w-5" />
            创建新作业
          </Button>
        </div>

        {/* 过滤器 */}
        <AssignmentFiltersComponent
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onClearFilters={clearFilters}
        />

        {/* 作业列表 */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg border border-gray-200 p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : filteredAssignments.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">暂无作业</h3>
            <p className="text-gray-600 mb-4">
              {Object.keys(filters).length > 0 
                ? '没有找到匹配的作业，请尝试调整筛选条件'
                : '开始创建第一个编程作业吧！'
              }
            </p>
            {Object.keys(filters).length === 0 && (
              <Button onClick={() => openModal('create')}>
                创建第一个作业
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAssignments.map((assignment) => (
              <AssignmentCard
                key={assignment.id}
                assignment={assignment}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onAssign={handleAssign}
              />
            ))}
          </div>
        )}
      </div>

      {/* 模态框 */}
      <AssignmentModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        mode={modalState.mode}
        assignment={modalState.assignment}
        onSuccess={handleSuccess}
      />
    </div>
  );
}
