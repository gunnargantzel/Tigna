import * as pdfjs from 'pdfjs-dist';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

export type PdfDocumentHandle = pdfjs.PDFDocumentProxy;

export async function loadPdf(url: string): Promise<PdfDocumentHandle> {
  const task = pdfjs.getDocument(url);
  return task.promise;
}

export async function renderPdfPage(
  pdf: PdfDocumentHandle,
  pageNumber: number,
  canvas: HTMLCanvasElement,
  scale: number,
): Promise<void> {
  const page = await pdf.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  const context = canvas.getContext('2d');
  if (!context) return;

  canvas.width = viewport.width;
  canvas.height = viewport.height;

  await page.render({ canvasContext: context, viewport, canvas }).promise;
}

export function downloadPdf(url: string, fileName: string) {
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export const ZOOM_LEVELS = [0.75, 1, 1.25, 1.5, 2] as const;

export type ZoomLevel = (typeof ZOOM_LEVELS)[number];

export function nextZoom(current: ZoomLevel, direction: 'in' | 'out'): ZoomLevel {
  const idx = ZOOM_LEVELS.indexOf(current);
  if (direction === 'in') {
    return ZOOM_LEVELS[Math.min(idx + 1, ZOOM_LEVELS.length - 1)];
  }
  return ZOOM_LEVELS[Math.max(idx - 1, 0)];
}
