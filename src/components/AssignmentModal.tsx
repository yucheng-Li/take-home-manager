import { useState } from "react";
import {
  TakeHomeAssignment,
  CreateAssignmentData,
  UpdateAssignmentData,
} from "@/types";
import { AssignmentAPI } from "@/lib/api";
import { Modal } from "@/components/ui/Modal";
import { AssignmentForm } from "@/components/AssignmentForm";
import { Button } from "@/components/ui/Button";

interface AssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit" | "assign";
  assignment?: TakeHomeAssignment;
  onSuccess: () => void;
}

export function AssignmentModal({
  isOpen,
  onClose,
  mode,
  assignment,
  onSuccess,
}: AssignmentModalProps) {
  const [loading, setLoading] = useState(false);
  const [candidateName, setCandidateName] = useState("");

  const getTitle = () => {
    switch (mode) {
      case "create":
        return "创建新作业";
      case "edit":
        return "编辑作业";
      case "assign":
        return "分配作业";
      default:
        return "";
    }
  };

  const handleSubmit = async (
    data: CreateAssignmentData | UpdateAssignmentData
  ) => {
    setLoading(true);
    try {
      if (mode === "create") {
        await AssignmentAPI.createAssignment(data as CreateAssignmentData);
      } else if (mode === "edit" && assignment) {
        await AssignmentAPI.updateAssignment(assignment.id, data);
      }
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Failed to save assignment:", error);
      alert("操作失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async () => {
    if (!candidateName.trim() || !assignment) return;

    setLoading(true);
    try {
      await AssignmentAPI.assignAssignment(assignment.id, candidateName.trim());
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Failed to assign assignment:", error);
      alert("分配失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (mode === "assign") {
      return (
        <div className="space-y-4">
          <div>
            <label
              htmlFor="candidateName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              候选人姓名 *
            </label>
            <input
              type="text"
              id="candidateName"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              placeholder="请输入候选人姓名"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div className="bg-gray-50 p-4 rounded-md">
            <h4 className="font-medium text-gray-900 mb-2">作业信息</h4>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">标题:</span> {assignment?.title}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">类型:</span> {assignment?.type}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">难度:</span>{" "}
              {assignment?.difficulty}
            </p>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={onClose} disabled={loading}>
              取消
            </Button>
            <Button
              onClick={handleAssign}
              loading={loading}
              disabled={!candidateName.trim()}
            >
              确认分配
            </Button>
          </div>
        </div>
      );
    }

    return (
      <AssignmentForm
        assignment={assignment}
        onSubmit={handleSubmit}
        onCancel={onClose}
        loading={loading}
      />
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={getTitle()}
      size={mode === "assign" ? "md" : "xl"}
    >
      {renderContent()}
    </Modal>
  );
}
