/**
 * Delete Confirmation Modal Component
 * Feature: UI Refinement - Custom Delete Modal
 */

'use client';

import { useEffect } from 'react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  todoTitle?: string;
}

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  todoTitle,
}: DeleteConfirmModalProps) {
  // Close on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = 'unset';
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
      >
        <div
          className="glass-strong rounded-2xl shadow-2xl shadow-red-500/20 max-w-md w-full p-6 pointer-events-auto transform transition-all border border-slate-700/50"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Icon */}
          <div className="flex items-center justify-center w-14 h-14 mx-auto mb-4 bg-red-500/20 rounded-full border border-red-500/30">
            <svg
              className="w-7 h-7 text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </div>

          {/* Title */}
          <h3
            id="delete-modal-title"
            className="text-2xl font-bold text-slate-100 text-center mb-3"
          >
            Delete Todo?
          </h3>

          {/* Description */}
          <p className="text-sm text-slate-400 text-center mb-6 leading-relaxed">
            {todoTitle ? (
              <>
                Are you sure you want to delete <span className="font-semibold text-slate-300">"{todoTitle}"</span>? This action cannot be undone.
              </>
            ) : (
              'Are you sure you want to remove this task? This action cannot be undone.'
            )}
          </p>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-slate-500"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-red-500 shadow-lg shadow-red-500/30"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
