import { useEffect, useRef, useState } from 'react';

import {
  downloadPdf,
  loadPdf,
  nextZoom,
  renderPdfPage,
  type PdfDocumentHandle,
  type ZoomLevel,
} from '../lib/pdfDocument';

import styles from './PdfViewer.module.css';

type PdfViewerProps = {
  pdfSrc: string;
  fileName: string;
  pageCount?: number;
};

export function PdfViewer({ pdfSrc, fileName, pageCount }: PdfViewerProps) {
  const [zoom, setZoom] = useState<ZoomLevel>(1);
  const [pdf, setPdf] = useState<PdfDocumentHandle | null>(null);
  const [pages, setPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    setPdf(null);

    loadPdf(pdfSrc)
      .then((doc) => {
        if (cancelled) return;
        setPdf(doc);
        setPages(pageCount ?? doc.numPages);
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [pdfSrc, pageCount]);

  useEffect(() => {
    if (!pdf || pages === 0) return;

    let cancelled = false;
    setLoading(true);

    (async () => {
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => resolve());
      });

      for (let i = 1; i <= pages; i++) {
        if (cancelled) return;
        const canvas = canvasRefs.current[i - 1];
        if (canvas) {
          await renderPdfPage(pdf, i, canvas, zoom);
        }
      }
      if (!cancelled) setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [pdf, pages, zoom]);

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <div className={styles.zoomGroup}>
          <button
            type="button"
            className={styles.toolBtn}
            onClick={() => setZoom((z) => nextZoom(z, 'out'))}
            aria-label="Zoom ut"
            disabled={zoom === 0.75}
          >
            −
          </button>
          <span className={styles.zoomLabel}>{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            className={styles.toolBtn}
            onClick={() => setZoom((z) => nextZoom(z, 'in'))}
            aria-label="Zoom inn"
            disabled={zoom === 2}
          >
            +
          </button>
        </div>
        <button type="button" className={styles.toolBtn} onClick={() => downloadPdf(pdfSrc, fileName)}>
          Last ned
        </button>
      </div>

      <div className={styles.canvas}>
        {loading ? <p className={styles.status}>Laster dokument…</p> : null}
        {error ? <p className={styles.status}>Kunne ikke vise PDF.</p> : null}
        {!error && pages > 0
          ? Array.from({ length: pages }, (_, i) => (
              <canvas
                key={`page-${i}`}
                ref={(el) => {
                  canvasRefs.current[i] = el;
                }}
                className={styles.page}
              />
            ))
          : null}
      </div>
    </div>
  );
}
