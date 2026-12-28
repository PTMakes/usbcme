'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, X } from 'lucide-react';
import type { SpecCitation } from '@/data/types';
import previews from '@/data/documentationPreviews.generated.json';

const Context = createContext<(citation: SpecCitation) => void>(() => {});
const images: Record<string, string> = previews;

export function DocumentationProvider({ children }: { children: ReactNode }) {
  const [citation, setCitation] = useState<SpecCitation | null>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!citation) return;
    const active = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    close.current?.focus();
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        setCitation(null);
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        // Prevent arrow keys from navigating an underlying ImagePreviewModal.
        event.stopImmediatePropagation();
      }
    };
    document.addEventListener('keydown', handler, true);
    return () => {
      document.removeEventListener('keydown', handler, true);
      document.body.style.overflow = prevOverflow;
      active?.focus();
    };
  }, [citation]);

  const sourceHint = citation
    ? (() => {
        try {
          const parsed = new URL(citation.url);
          const pageMatch = citation.url.match(/#page=(\d+)$/);
          return pageMatch ? `${parsed.hostname} · PDF p. ${pageMatch[1]}` : parsed.hostname;
        } catch {
          return '';
        }
      })()
    : '';

  return (
    <Context.Provider value={setCitation}>
      {children}
      {citation && createPortal(
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4" onClick={(event) => {
          event.stopPropagation();
          setCitation(null);
        }}>
          <section role="dialog" aria-modal="true" aria-label="Documentation preview"
            className="flex max-h-[92vh] w-full max-w-4xl flex-col rounded-2xl bg-image-bg text-modal-text shadow-2xl"
            onClick={(event) => event.stopPropagation()}>
            <header className="flex items-start justify-between gap-4 p-5">
              <div className="min-w-0">
                <h2 className="font-semibold">{citation.label}</h2>
                {citation.note && <p className="mt-1 text-sm text-modal-text-secondary">{citation.note}</p>}
              </div>
              <button ref={close} onClick={() => setCitation(null)} aria-label="Close documentation" className="shrink-0 cursor-pointer rounded-md p-1 text-modal-text-muted hover:text-modal-text-hover"><X size={20} /></button>
            </header>
            <div className="min-h-0 flex-1 overflow-auto border-y border-slate-400/30 bg-white">
              {images[citation.url] ? (
                <img src={images[citation.url]} alt={`Screenshot of ${citation.label}`} className="mx-auto h-auto w-full object-contain" />
              ) : citation.url.includes('#page=') ? (
                <iframe title={citation.label} src={citation.url} className="h-[65vh] w-full" />
              ) : (
                <p className="p-6 text-sm text-slate-700">A captured preview is unavailable for this reference. Use the button below to view the original documentation.</p>
              )}
            </div>
            <footer className="flex flex-wrap items-center justify-between gap-3 p-4">
              {sourceHint && <span className="text-xs text-modal-text-secondary truncate">{sourceHint}</span>}
              <a href={citation.url} target="_blank" rel="noopener noreferrer" className="ml-auto flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-modal-text shadow-sm hover:bg-modal-surface">
                Open documentation page <ExternalLink size={16} />
              </a>
            </footer>
          </section>
        </div>, document.body)}
    </Context.Provider>
  );
}

export default function DocumentationLink({ citation, children, className, ariaLabel }: {
  citation?: SpecCitation;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  const open = useContext(Context);
  if (!citation) return <>{children}</>;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    open(citation);
  };

  if (className) {
    return (
      <a href={citation.url} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}
        className={className}
        onClick={handleClick}>{children}</a>
    );
  }

  return (
    <>
      {children}
      <a href={citation.url} target="_blank" rel="noopener noreferrer"
        aria-label={ariaLabel ?? `View documentation: ${citation.label}`}
        title={citation.label}
        className="ml-1.5 inline-flex align-[-2px] text-dim hover:text-accent cursor-pointer transition-colors"
        onClick={handleClick}>
        <ExternalLink size={13} aria-hidden="true" />
      </a>
    </>
  );
}
