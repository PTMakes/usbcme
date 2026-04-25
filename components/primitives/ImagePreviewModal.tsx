'use client';

import { useEffect } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';

interface ImagePreviewModalProps {
  open: boolean;
  onClose: () => void;
  imagePath: string;
  name: string;
  author?: string;
  license?: string;
  sourceUrl?: string;
}

export default function ImagePreviewModal({
  open,
  onClose,
  imagePath,
  name,
  author,
  license,
  sourceUrl,
}: ImagePreviewModalProps) {
  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  function handleDownload() {
    const a = document.createElement('a');
    a.href = imagePath;
    a.download = imagePath.split('/').pop() ?? 'image.svg';
    a.click();
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >
      {/* Dialog */}
      <div
        className="relative bg-image-bg rounded-2xl p-6 flex flex-col items-center max-w-[360px] w-full mx-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-modal-text-muted hover:text-modal-text-hover cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* SVG preview */}
        <img
          src={imagePath}
          alt={name}
          className="w-60 h-60 object-contain"
        />

        {/* Metadata */}
        <p className="text-base font-semibold text-modal-text mt-4 text-center">{name}</p>
        {author && (
          <p className="text-xs text-modal-text-secondary mt-1">By {author}</p>
        )}
        {license && (
          <p className="text-fine text-modal-text-muted mt-0.5">{license}</p>
        )}
        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-fine text-modal-link underline mt-1 cursor-pointer"
          >
            View on Wikimedia Commons
            <ExternalLink size={10} />
          </a>
        )}

        {/* Download button */}
        <button
          onClick={handleDownload}
          className="mt-4 flex items-center gap-2 px-4 py-2.5 bg-white rounded-lg text-data font-medium text-modal-text hover:bg-modal-surface cursor-pointer shadow-sm"
        >
          <Download size={16} />
          Download SVG
        </button>
      </div>
    </div>
  );
}
