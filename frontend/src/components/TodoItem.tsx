/**
 * TodoItem Component - Individual todo with actions
 * Feature: 003-nextjs-frontend-integration
 * Agent: frontend-agent
 */

'use client';

import { useState } from 'react';
import { Todo, TodoUpdateRequest } from '@/lib/types';
import DeleteConfirmModal from './DeleteConfirmModal';

interface TodoItemProps {
  todo: Todo;
  onEdit: (data: TodoUpdateRequest) => Promise<void | Todo>;
  onDelete: () => Promise<void>;
  onToggleComplete: () => Promise<void>;
}

export default function TodoItem({
  todo,
  onEdit,
  onDelete,
  onToggleComplete,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [loading, setLoading] = useState(false);

  const handleEdit = async () => {
    if (!editTitle.trim()) {
      return;
    }

    setLoading(true);
    try {
      await onEdit({
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
      });
      setIsEditing(false);
    } catch (error) {
      // Error handling is done in useTodos hook
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    setLoading(true);
    try {
      await onDelete();
    } catch (error) {
      // Error handling is done in useTodos hook
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async () => {
    try {
      await onToggleComplete();
    } catch (error) {
      // Error handling is done in useTodos hook
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="glass-strong shadow-xl shadow-indigo-500/20 rounded-xl p-5 border-2 border-indigo-500/50">
        <div className="space-y-4">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            placeholder="Title"
            maxLength={255}
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            rows={2}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
            placeholder="Description (optional)"
            maxLength={1000}
          />
          <div className="flex space-x-3">
            <button
              onClick={handleEdit}
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold py-2.5 px-4 rounded-lg disabled:opacity-50 transition-all shadow-lg shadow-indigo-500/30"
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={handleCancelEdit}
              disabled={loading}
              className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold py-2.5 px-4 rounded-lg disabled:opacity-50 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass shadow-lg shadow-slate-900/20 rounded-xl p-5 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:scale-[1.02] border border-slate-700/50 group">
      <div className="flex items-start space-x-4">
        <input
          type="checkbox"
          checked={todo.is_completed}
          onChange={handleToggleComplete}
          className="mt-1.5 h-5 w-5 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-900 border-slate-600 rounded cursor-pointer transition-all"
        />
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-bold transition-colors ${
              todo.is_completed
                ? 'line-through text-slate-500'
                : 'text-slate-100 group-hover:text-indigo-300'
            }`}
          >
            {todo.title}
          </h3>
          {todo.description && (
            <p
              className={`mt-2 text-sm leading-relaxed ${
                todo.is_completed ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              {todo.description}
            </p>
          )}
          <p className="mt-3 text-xs text-slate-500 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {new Date(todo.created_at).toLocaleDateString()}
          </p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsEditing(true)}
            disabled={loading}
            className="text-indigo-400 hover:text-indigo-300 font-semibold text-sm px-3 py-2 rounded-lg hover:bg-slate-800/50 disabled:opacity-50 transition-all"
          >
            Edit
          </button>
          <button
            onClick={handleDeleteClick}
            disabled={loading}
            className="text-red-400 hover:text-red-300 font-semibold text-sm px-3 py-2 rounded-lg hover:bg-slate-800/50 disabled:opacity-50 transition-all"
          >
            {loading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        todoTitle={todo.title}
      />
    </div>
  );
}
