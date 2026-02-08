/**
 * Dashboard Page - Todo Management
 * Feature: 003-nextjs-frontend-integration
 * Agent: frontend-agent
 */

'use client';

import { useTodos } from '@/hooks/useTodos';
import TodoForm from '@/components/TodoForm';
import TodoList from '@/components/TodoList';
import LoadingSkeleton from '@/components/LoadingSkeleton';

export default function DashboardPage() {
  const {
    todos,
    loading,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
  } = useTodos();

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">
          <span className="gradient-text">My Todo List</span>
        </h1>
        <p className="text-slate-400 text-lg">
          Manage your tasks efficiently
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <TodoForm onSubmit={createTodo} loading={loading} />
        </div>

        <div className="lg:col-span-2">
          {loading && todos.length === 0 ? (
            <LoadingSkeleton count={3} />
          ) : (
            <TodoList
              todos={todos}
              onEdit={updateTodo}
              onDelete={deleteTodo}
              onToggleComplete={toggleComplete}
            />
          )}
        </div>
      </div>
    </div>
  );
}
