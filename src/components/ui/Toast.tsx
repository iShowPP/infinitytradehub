'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
            className="pointer-events-auto flex items-center justify-between p-4 rounded-xl border shadow-lg glass border-border"
          >
            <div className="flex items-center gap-3">
              {toast.type === 'success' && (
                <CheckCircle size={20} className="text-success" />
              )}
              {toast.type === 'error' && (
                <XCircle size={20} className="text-error" />
              )}
              {toast.type === 'info' && (
                <Info size={20} className="text-accent" />
              )}
              <p className="text-sm font-medium text-foreground">{toast.message}</p>
            </div>
            
            <button
              onClick={() => removeToast(toast.id)}
              className="text-muted hover:text-foreground transition-colors ml-4 cursor-pointer"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
