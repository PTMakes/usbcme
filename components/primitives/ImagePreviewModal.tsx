'use client';

import DocumentationLink from './DocumentationLink';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X, Download, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

export interface ImageView {
  /** Tab text. Tabs only show when there is more than one view. */
  label: string;
  imagePath: string;
  /** Optional filename override for Download SVG (useful for data: URIs). */
  downloadFilename?: string;
  /** Render the preview wider (e.g. for labeled pinout or protocol diagrams). */
  wide?: boolean;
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
  onPrev?: () => void;
  onNext?: () => void;
  prevLabel?: string;
  nextLabel?: string;
  /** Position in the current list, e.g. "1 / 21". */
  positionLabel?: string;
}

function sourceLinkText(url: string): string {
  return new URL(url).hostname === 'commons.wikimedia.org' ? 'View on Wikimedia Commons' : 'View source';
}

/** Mount to open, unmount to close. */
export default function ImagePreviewModal({
  name,
  views,
  notes,
  onClose,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  positionLabel,
}: ImagePreviewModalProps) {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const matchedIndex = selectedLabel ? views.findIndex((v) => v.label === selectedLabel) : -1;
  const activeIndex = matchedIndex >= 0 ? matchedIndex : 0;
  const view = views[activeIndex];
  const showNav = Boolean(onPrev || onNext || positionLabel);

  // Lock body scroll and manage focus while modal is open
  useEffect(() => {
    const active = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      active?.focus();
    };
  }, []);

  // Close on Escape and navigate with Left/Right arrows
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext) {
        e.preventDefault();
        onNext();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose, onPrev, onNext]);

  if (!view || typeof document === 'undefined') return null;

  function handleDownload() {
    const a = document.createElement('a');
    a.href = view.imagePath;
    a.download = view.downloadFilename ?? (view.imagePath.split('/').pop() || 'image.svg');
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

  return createPortal(
    /* Backdrop */
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-2 sm:px-4"
      onClick={onClose}
    >
      <div className="flex items-center justify-center gap-2 sm:gap-4 w-full max-w-[1080px]">
        {showNav && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev?.();
            }}
            disabled={!onPrev}
            aria-label={prevLabel ? `Previous: ${prevLabel}` : 'Previous item'}
            title={prevLabel ? `Previous: ${prevLabel}` : 'Previous item'}
            className="shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-card/90 border border-white/15 text-main shadow-lg flex items-center justify-center cursor-pointer hover:bg-card disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={22} />
          </button>
        )}

        {/* Dialog */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label={name}
          className={`relative bg-image-bg rounded-2xl p-6 w-full max-h-[90vh] overflow-y-auto shadow-2xl ${notes
            ? view.wide
              ? 'max-w-[960px] flex flex-col lg:grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-6'
              : 'max-w-[780px] flex flex-col sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-6'
            : view.wide
              ? 'max-w-[720px] flex flex-col items-center'
              : 'max-w-[400px] flex flex-col items-center'}`}
          onClick={(e) => e.stopPropagation()}
        >
          {positionLabel && (
            <span className="absolute top-3.5 left-4 text-xs font-medium text-modal-text-muted">
              {positionLabel}
            </span>
          )}

          {/* Close button */}
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 rounded-md p-1 text-modal-text-muted hover:text-modal-text-hover cursor-pointer"
          >
            <X size={18} />
          </button>

          <div className="flex flex-col items-center justify-center min-w-0">
            {views.length > 1 && (
              <div className="flex flex-wrap justify-center gap-1 mb-4 px-6">
                {views.map((v, i) => (
                  <button
                    key={v.imagePath}
                    onClick={() => setSelectedLabel(v.label)}
                    aria-pressed={i === activeIndex}
                    className={`px-3 py-1.5 rounded-lg text-fine font-medium cursor-pointer ${
                      i === activeIndex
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
              className={view.wide ? 'w-full max-w-[540px] max-h-[70vh] object-contain' : 'w-60 h-60 object-contain'}
            />
            {notes && downloadButton}
          </div>

          {/* Metadata */}
          <div className={notes
            ? view.wide
              ? 'min-w-0 text-left pt-4 lg:pt-2 lg:pl-6 lg:border-l border-slate-400/30'
              : 'min-w-0 text-left pt-4 sm:pt-2 sm:pl-6 sm:border-l border-slate-400/30'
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

        {showNav && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext?.();
            }}
            disabled={!onNext}
            aria-label={nextLabel ? `Next: ${nextLabel}` : 'Next item'}
            title={nextLabel ? `Next: ${nextLabel}` : 'Next item'}
            className="shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-card/90 border border-white/15 text-main shadow-lg flex items-center justify-center cursor-pointer hover:bg-card disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>
    </div>,
    document.body,
  );
}
