import { useEffect } from 'react';
import { Icon } from '../../utils/icons';

// Generic overlay used for videos, documents and pages.
export default function Modal({ open, onClose, title, subtitle, children, externalUrl }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-md bg-navy-dark shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 p-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
            {subtitle && <p className="text-sm text-gold">{subtitle}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded p-2 text-white/80 hover:bg-white/10 hover:text-white"
                title="Open original"
              >
                <Icon name="external" size={18} />
              </a>
            )}
            <button
              onClick={onClose}
              className="rounded p-2 text-white/80 hover:bg-white/10 hover:text-white"
              aria-label="Close"
            >
              <Icon name="close" size={20} />
            </button>
          </div>
        </div>
        <div className="overflow-auto">{children}</div>
      </div>
    </div>
  );
}
