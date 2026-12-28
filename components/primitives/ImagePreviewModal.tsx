'use client';

import { useEffect, useState } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';

export interface ImageView {
  /** Tab text. Tabs only show when there is more than one view. */
  label: string;
  imagePath: string;
  /** Short lines under the name, e.g. dimensions and where they came from. */
  details?: readonly string[];
  author?: string;
  license?: string;
  sourceUrl?: string;
}

interface ImagePreviewModalProps {
  name: string;
  views: readonly ImageView[];
  onClose: () => void;
}

function sourceLinkText(url: string): string {
  return new URL(url).hostname === 'commons.wikimedia.org' ? 'View on Wikimedia Commons' : 'View source';
}

/** Mount to open, unmount to close. */
export default function ImagePreviewModal({ name, views, onClose }: ImagePreviewModalProps) {
  const [index, setIndex] = useState(0);
  const view = views[index];

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  function handleDownload() {
    const a = document.createElement('a');
    a.href = view.imagePath;
    a.download = view.imagePath.split('/').pop() ?? 'image.svg';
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
        role="dialog"
        aria-modal="true"
        aria-label={name}
        className="relative bg-image-bg rounded-2xl p-6 flex flex-col items-center max-w-[400px] w-full mx-4 max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 text-modal-text-muted hover:text-modal-text-hover cursor-pointer"
        >
          <X size={18} />
        </button>

        {views.length > 1 && (
          <div className="flex flex-wrap justify-center gap-1 mb-4 px-6">
            {views.map((v, i) => (
              <button
                key={v.imagePath}
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                className={`px-3 py-1.5 rounded-lg text-fine font-medium cursor-pointer ${
                  i === index
                    ? 'bg-white text-modal-text shadow-sm'
                    : 'text-modal-text-secondary hover:text-modal-text-hover'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}

        {/* SVG preview */}
        <img
          src={view.imagePath}
          alt={views.length > 1 ? `${name}: ${view.label}` : name}
          className="w-60 h-60 object-contain"
        />

        {/* Metadata */}
        <p className="text-base font-semibold text-modal-text mt-4 text-center">{name}</p>
        {view.details?.map((line) => (
          <p key={line} className="text-xs text-modal-text-secondary mt-1 text-center">{line}</p>
        ))}
        {view.author && (
          <p className="text-xs text-modal-text-secondary mt-1">By {view.author}</p>
        )}
        {view.license && (
          <p className="text-fine text-modal-text-muted mt-0.5">{view.license}</p>
        )}
        {view.sourceUrl && (
          <a
            href={view.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-fine text-modal-link underline mt-1 cursor-pointer"
          >
            {sourceLinkText(view.sourceUrl)}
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
