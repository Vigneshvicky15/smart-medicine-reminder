import React, { useEffect } from "react";

/**
 * Accessible modal with fade/scale animation.
 */
function Modal({ title, children, isOpen, onClose, primaryAction, secondaryAction }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-200 transition-all duration-200 ease-out scale-100 opacity-100">
        <div className="px-5 pt-4 pb-3 border-b border-slate-100">
          <h2 id="modal-title" className="text-base font-semibold text-slate-900">
            {title}
          </h2>
        </div>
        <div className="px-5 py-4 text-sm text-slate-700">{children}</div>
        <div className="flex items-center justify-end gap-2 px-5 pb-4 pt-2">
          {secondaryAction && (
            <button
              type="button"
              onClick={secondaryAction.onClick}
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition-transform duration-150 ease-out hover:scale-105 hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
            >
              {secondaryAction.label}
            </button>
          )}
          {primaryAction && (
            <button
              type="button"
              onClick={primaryAction.onClick}
              className="inline-flex items-center rounded-full bg-danger-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-transform duration-150 ease-out hover:scale-105 hover:bg-danger-500/90 focus:outline-none focus:ring-2 focus:ring-danger-500 focus:ring-offset-1"
            >
              {primaryAction.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Modal;

