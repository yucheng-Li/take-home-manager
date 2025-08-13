# 任务管理系统 (Take-Home Assignment Manager)

一个基于 Next.js 的现代化 Web 前端应用程序，专为管理员设计，用于管理和分配编程任务给求职者。

## 🎯 项目概述

本项目旨在展示前端开发技能，包括架构设计、状态管理、UI/UX 设计、API 集成和异常处理。系统提供了完整的任务生命周期管理，从创建、编辑、分配到完成的全流程支持。

## 🚀 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS 3
- **UI 组件**: Headless UI + Heroicons
- **状态管理**: React Hooks (useState, useEffect)
- **数据持久化**: LocalStorage (模拟 API)
- **日期处理**: date-fns
- **工具库**: clsx (条件类名)

## 🏗️ 架构设计

### 1. 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 主页面
├── components/            # 可复用组件
│   ├── ui/               # 基础 UI 组件
│   │   ├── Badge.tsx     # 标签组件
│   │   ├── Button.tsx    # 按钮组件
│   │   └── Modal.tsx     # 模态框组件
│   ├── AssignmentCard.tsx    # 任务卡片
│   ├── AssignmentForm.tsx    # 任务表单
│   ├── AssignmentFilters.tsx # 过滤器组件
│   ├── AssignmentModal.tsx   # 任务模态框
│   └── Statistics.tsx        # 统计信息
├── lib/                  # 工具库
│   ├── api.ts           # API 服务层
│   └── mockData.ts      # 模拟数据
└── types/               # TypeScript 类型定义
    └── index.ts         # 核心类型接口
```
