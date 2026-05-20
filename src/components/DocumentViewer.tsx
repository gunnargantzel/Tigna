import type { DocumentPreview } from '../data/mockCase';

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

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <div>
          <div className={styles.fileName}>{document.fileName ?? document.title}</div>
          {document.pages ? (
            <div className={styles.meta}>
              {document.pages} {document.pages === 1 ? 'side' : 'sider'}
              {document.uploadedAt ? ` · ${document.uploadedAt}` : ''}
            </div>
          ) : null}
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.toolBtn}>
            Zoom
          </button>
          <button type="button" className={styles.toolBtn}>
            Last ned
          </button>
        </div>
      </div>

      <div className={styles.canvas}>
        {document.previewSrc ? (
          <img src={document.previewSrc} alt={document.title} className={styles.page} />
        ) : (
          <div className={styles.noPreview}>Forhåndsvisning ikke tilgjengelig</div>
        )}
      </div>

      {document.note ? <p className={styles.note}>{document.note}</p> : null}
    </div>
  );
}
