import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'lg',
  showCloseButton = true,
}) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => (document.body.style.overflow = 'unset');
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <>
      {/* Full-screen backdrop with blur - covers navbar too */}
      <div
        className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-2xl transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 pointer-events-none">
        <div
          className={`relative w-full ${sizeClasses[size]} max-h-[90vh] flex flex-col bg-gradient-to-br from-purple-700/20 via-blue-600/20 to-purple-800/20 border border-white/20 rounded-2xl shadow-[0_0_40px_rgba(139,92,246,0.35)] backdrop-blur-2xl transform transition-all duration-300 pointer-events-auto`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          {(title || showCloseButton) && (
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5 sticky top-0 z-10">
              {title && (
                <h3 className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-blue-400">
                  {title}
                </h3>
              )}
              {showCloseButton && (
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-white/10 text-purple-200 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          )}

          {/* Scrollable Content */}
          <div className="px-6 py-6 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-700/40 scrollbar-track-transparent">
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;
