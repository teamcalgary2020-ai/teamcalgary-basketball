import React from 'react';
import { X, AlertTriangle } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isDamage?: boolean; // If true, colors confirmed button red/orange for warning actions
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmText = '확인',
  cancelText = '취소',
  isDamage = true,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      {/* Modal Wrapper */}
      <div 
        className="w-full max-w-md bg-zinc-900 border border-stone-800 rounded-2xl shadow-2xl overflow-hidden transform scale-100 transition-all duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header line with icon */}
        <div className="p-6 pb-4 flex items-start space-x-4">
          <div className={`p-2.5 rounded-xl shrink-0 ${isDamage ? 'bg-red-500/10 border border-red-500/20 text-red-500' : 'bg-amber-500/10 border border-amber-500/20 text-amber-500'}`}>
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1.5 text-left">
            <h3 className="text-sm font-black text-white tracking-tight leading-none uppercase">
              {title}
            </h3>
            <p className="text-xs text-zinc-400 font-medium leading-relaxed whitespace-pre-line">
              {message}
            </p>
          </div>
        </div>

        {/* Action Button Row */}
        <div className="bg-stone-950/80 px-6 py-4 border-t border-stone-850 flex items-center justify-end space-x-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 border border-stone-800 hover:border-stone-700/60 text-stone-300 rounded-xl text-xs font-black tracking-tight transition-all cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onCancel(); // Automatically close
            }}
            className={`px-5 py-2 rounded-xl text-xs font-black tracking-tight transition-all cursor-pointer text-white ${
              isDamage 
                ? 'bg-red-650 hover:bg-red-550 border border-red-500/25 shadow-lg shadow-red-950/30' 
                : 'bg-amber-550 hover:bg-amber-500 border border-amber-500/20 text-stone-950'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
