import type { DocumentPreview } from '../data/mockCase';
import { PdfViewer } from './PdfViewer';

import styles from './DocumentViewer.module.css';

type DocumentViewerProps = {
  document: DocumentPreview | null;
};

export function DocumentViewer({ document }: DocumentViewerProps) {
  if (!document) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Velg et dokument</p>
        <p className={styles.emptyHint}>Klikk på et dokumentkort for å se forhåndsvisning.</p>
      </div>
    );
  }

  const fileName = document.fileName ?? `${document.title}.pdf`;

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <div>
          <div className={styles.fileName}>{fileName}</div>
          {document.pages ? (
            <div className={styles.meta}>
              {document.pages} {document.pages === 1 ? 'side' : 'sider'}
              {document.uploadedAt ? ` · ${document.uploadedAt}` : ''}
            </div>
          ) : null}
        </div>
      </div>

      {document.pdfSrc ? (
        <PdfViewer pdfSrc={document.pdfSrc} fileName={fileName} pageCount={document.pages} />
      ) : (
        <div className={styles.canvas}>
          <div className={styles.noPreview}>Dokumentet er ikke lastet opp ennå</div>
        </div>
      )}

      {document.note ? <p className={styles.note}>{document.note}</p> : null}
    </div>
  );
}
