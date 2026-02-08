/**
 * TodoList Component - Display array of todos
 * Feature: 003-nextjs-frontend-integration
 * Agent: frontend-agent
 */

'use client';

import { Todo, TodoUpdateRequest } from '@/lib/types';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onEdit: (id: string, data: TodoUpdateRequest) => Promise<void | Todo>;
  onDelete: (id: string) => Promise<void>;
  onToggleComplete: (id: string) => Promise<void>;
}

export default function TodoList({
  todos,
  onEdit,
  onDelete,
  onToggleComplete,
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="glass shadow-xl shadow-violet-500/10 rounded-2xl p-12 text-center border border-slate-700/50">
        <div className="text-6xl mb-4">📝</div>
        <p className="text-slate-300 text-lg font-medium">
          No todos yet. Create your first task!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onEdit={(data) => onEdit(todo.id, data)}
          onDelete={() => onDelete(todo.id)}
          onToggleComplete={() => onToggleComplete(todo.id)}
        />
      ))}
    </div>
  );
}
