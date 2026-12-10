"use client";

import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

export type ViewerFigure = { src: string; alt: string; caption: string; width: number; height: number };

const control =
  "grid size-11 shrink-0 place-items-center rounded-md border border-line-strong bg-bg/85 text-fg hover:border-subtle hover:bg-raised";

/**
 * Full-screen viewer for one project's figures, layered on server-rendered markup (children).
 * Elements marked data-viewer-index open it. Their real links still open the image file
 * when JavaScript is off, or on a modified click (new tab).
 */
export function ImageViewer({ figures, children }: { figures: ViewerFigure[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [zoomWidth, setZoomWidth] = useState<number | null>(null);
  const isOpen = index !== null;
  const figure = isOpen ? figures[index] : null;

  const go = useCallback((step: number) => {
    setZoomWidth(null);
    setIndex((i) => (i === null ? i : (i + step + figures.length) % figures.length));
  }, [figures.length]);

  function toggleZoom() {
    const shown = image.current?.getBoundingClientRect().width;
    setZoomWidth((w) => (w || !shown ? null : Math.round(shown * 2)));
  }

  function onOpenClick(e: React.MouseEvent) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-viewer-index]");
    if (!el) return;
    e.preventDefault();
    const i = Number(el.dataset.viewerIndex);
    // Focus goes back to the figure's link, the keyboard-reachable control for that image.
    opener.current = root.current?.querySelector<HTMLElement>(`a[data-viewer-index="${i}"]`) ?? null;
    setZoomWidth(null);
    setIndex(i);
  }

  // Open the modal and lock page scrolling for as long as it is open.
  useEffect(() => {
    const d = dialog.current;
    if (!d || !isOpen) return;
    if (!d.open) d.showModal();
    closeButton.current?.focus();
    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = overflow;
    };
  }, [isOpen]);

  // Centre the zoomed image in its scroll area.
  useLayoutEffect(() => {
    const s = stage.current;
    if (s && zoomWidth) {
      s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2;
      s.scrollTop = (s.scrollHeight - s.clientHeight) / 2;
    }
  }, [zoomWidth]);

  function onClose() {
    setIndex(null);
    setZoomWidth(null);
    opener.current?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDialogElement>) {
    const key = e.key.toLowerCase();
    if (key === "arrowright" || key === "d") {
      e.preventDefault();
      go(1);
    } else if (key === "arrowleft" || key === "a") {
      e.preventDefault();
      go(-1);
    } else if (key === "tab") {
      // Keep Tab inside the viewer instead of moving out to the browser's own controls.
      const items = [...e.currentTarget.querySelectorAll<HTMLElement>("button, [tabindex='0']")];
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  // Clicks on the empty area around the image (marked data-backdrop) close the viewer.
  function onDialogClick(e: React.MouseEvent<HTMLDialogElement>) {
    const t = e.target as HTMLElement;
    if (t === e.currentTarget || t.dataset.backdrop !== undefined) dialog.current?.close();
  }

  function onTouchEnd(e: React.TouchEvent) {
    const start = touchX.current;
    touchX.current = null;
    if (start === null || zoomWidth) return;
    const dx = e.changedTouches[0].clientX - start;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }

  return (
    <div ref={root} onClick={onOpenClick}>
      {children}
      <dialog
        ref={dialog}
        aria-label="Image viewer"
        onClose={onClose}
        onKeyDown={onKeyDown}
        onClick={onDialogClick}
        className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 text-fg backdrop:bg-[#05070a]/90 open:flex open:flex-col"
      >
        {figure && (
          <>
            <p className="sr-only" aria-live="polite">
              Image {index! + 1} of {figures.length}: {figure.caption}
            </p>
            <div className="flex items-start gap-3 border-b border-line bg-bg/90 px-3 py-2 sm:px-5">
              <p className="min-w-0 flex-1 self-center text-xs leading-relaxed text-muted sm:text-sm" aria-hidden="true">
                <span className="mr-3 font-mono text-signal">
                  {index! + 1} / {figures.length}
                </span>
                {figure.caption}
              </p>
              <button type="button" onClick={toggleZoom} className={control} aria-label={zoomWidth ? "Zoom out" : "Zoom in"}>
                {zoomWidth ? <ZoomOut className="size-5" aria-hidden="true" /> : <ZoomIn className="size-5" aria-hidden="true" />}
              </button>
              <button ref={closeButton} type="button" onClick={() => dialog.current?.close()} className={control} aria-label="Close image viewer">
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1">
              <div
                ref={stage}
                data-backdrop=""
                onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
                onTouchEnd={onTouchEnd}
                // pan-y: horizontal swipes are ours, so the browser's edge "back" gesture can't fire.
                className={
                  zoomWidth
                    ? "min-h-0 min-w-0 flex-1 overflow-auto overscroll-contain"
                    : "flex min-h-0 min-w-0 flex-1 touch-pan-y items-center justify-center px-14 py-4 sm:px-20"
                }
              >
                <div data-backdrop="" className={zoomWidth ? "flex min-h-full min-w-fit items-center justify-center p-4" : "contents"}>
                  {/* A plain img: the viewer shows the original file uncropped, never above its natural size. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    ref={image}
                    key={figure.src}
                    src={figure.src}
                    alt={figure.alt}
                    width={figure.width}
                    height={figure.height}
                    onClick={toggleZoom}
                    style={zoomWidth ? { width: zoomWidth } : undefined}
                    className={
                      zoomWidth
                        ? "h-auto max-w-none cursor-zoom-out"
                        : "h-auto max-h-full w-auto max-w-full cursor-zoom-in object-contain"
                    }
                  />
                </div>
              </div>
              {figures.length > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} className={`${control} absolute top-1/2 left-1.5 -translate-y-1/2 sm:left-4`} aria-label="Previous image">
                    <ChevronLeft className="size-6" aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => go(1)} className={`${control} absolute top-1/2 right-1.5 -translate-y-1/2 sm:right-4`} aria-label="Next image">
                    <ChevronRight className="size-6" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
