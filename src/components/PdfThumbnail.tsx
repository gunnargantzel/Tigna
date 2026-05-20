import { useEffect, useRef, useState } from 'react';

import { loadPdf, renderPdfPage } from '../lib/pdfDocument';

import styles from './PdfThumbnail.module.css';

type PdfThumbnailProps = {
  pdfSrc: string;
  alt?: string;
  className?: string;
};

export function PdfThumbnail({ pdfSrc, alt = '', className }: PdfThumbnailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    if (!canvas) return;

    loadPdf(pdfSrc)
      .then((pdf) => renderPdfPage(pdf, 1, canvas, 0.35))
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [pdfSrc]);

  if (failed) {
    return (
      <div className={`${styles.fallback} ${className ?? ''}`}>
        <span>PDF</span>
      </div>
    );
  }

  return <canvas ref={canvasRef} className={`${styles.canvas} ${className ?? ''}`} aria-label={alt} />;
}
