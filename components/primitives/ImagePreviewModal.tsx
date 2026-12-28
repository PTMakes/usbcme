'use client';

import DocumentationLink from './DocumentationLink';

import { useEffect, useState, type ReactNode } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';

export interface ImageView {
  /** Tab text. Tabs only show when there is more than one view. */
  label: string;
  imagePath: string;
  /** Short lines under the name, e.g. dimensions and caveats. */
  details?: readonly string[];
  author?: string;
  license?: string;
  sourceUrl?: string;
  /** Text for the clickable source citation. */
  sourceLabel?: string;
}

interface ImagePreviewModalProps {
  name: string;
  views: readonly ImageView[];
  /** Connector information displayed beside the drawing on wider screens. */
  notes?: ReactNode;
  onClose: () => void;
}

function sourceLinkText(url: string): string {
  return new URL(url).hostname === 'commons.wikimedia.org' ? 'View on Wikimedia Commons' : 'View source';
}

/** Mount to open, unmount to close. */
export default function ImagePreviewModal({ name, views, notes, onClose }: ImagePreviewModalProps) {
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

  const downloadButton = (
    <button
      onClick={handleDownload}
      className="mt-4 flex items-center gap-2 px-4 py-2.5 bg-white rounded-lg text-data font-medium text-modal-text hover:bg-modal-surface cursor-pointer shadow-sm"
    >
      <Download size={16} />
      Download SVG
    </button>
  );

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
        className={`relative bg-image-bg rounded-2xl p-6 w-full mx-4 max-h-[90vh] overflow-y-auto shadow-2xl ${notes
          ? 'max-w-[780px] flex flex-col sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-6'
          : 'max-w-[400px] flex flex-col items-center'}`}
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

        <div className="flex flex-col items-center justify-center min-w-0">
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
          {notes && downloadButton}
        </div>

        {/* Metadata */}
        <div className={notes
          ? 'min-w-0 text-left pt-4 sm:pt-2 sm:pl-6 sm:border-l border-slate-400/30'
          : 'flex flex-col items-center text-center mt-4 w-full'}>
          <p className="text-base font-semibold text-modal-text">{name}</p>
          {notes && <div className="mt-3">{notes}</div>}
          <div className={notes ? 'mt-4 border-t border-slate-400/30 pt-3 space-y-1.5' : 'mt-1 space-y-1'}>
            {notes && <p className="text-sm font-semibold text-modal-text">{view.label} drawing</p>}
            {view.details?.map((line) => (
              <p key={line} className="text-xs leading-relaxed text-modal-text-secondary">{line}</p>
            ))}
            {view.author && (
              <p className="text-xs text-modal-text-secondary">By {view.author}</p>
            )}
            {view.license && (
              <p className="text-fine text-modal-text-muted">{view.license}</p>
            )}
            {view.sourceUrl && view.sourceLabel ? (
              <DocumentationLink citation={{ url: view.sourceUrl, label: view.sourceLabel }} className="block text-fine leading-relaxed text-modal-link underline cursor-pointer break-words">
                {view.sourceLabel} <ExternalLink size={10} className="inline align-baseline" />
              </DocumentationLink>
            ) : view.sourceUrl && (
              <a
                href={view.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-fine leading-relaxed text-modal-link underline cursor-pointer break-words"
              >
                {view.sourceLabel ?? sourceLinkText(view.sourceUrl)}{' '}
                <ExternalLink size={10} className="inline align-baseline" />
              </a>
            )}
          </div>
        </div>

        {!notes && downloadButton}
      </div>
    </div>
  );
}
