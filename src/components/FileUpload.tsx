import { Button } from './Button';
import { PdfThumbnail } from './PdfThumbnail';
import type { RecentUpload } from '../data/mockCase';

import styles from './FileUpload.module.css';

export type FileUploadProps = {
  title?: string;
  hint?: string;
  recentUploads?: RecentUpload[];
  readOnly?: boolean;
};

export function FileUpload({
  title = 'Dra og slipp filer hit',
  hint = 'PDF eller bilder opptil 25 MB. Filer hashes lokalt før opplasting (mock).',
  recentUploads = [],
  readOnly = false,
}: FileUploadProps) {
  return (
    <div className={styles.wrap}>
      {!readOnly ? (
        <div className={styles.zone}>
          <p className={styles.title}>{title}</p>
          <p className={styles.hint}>{hint}</p>
          <div className={styles.actions}>
            <Button variant="secondary">Velg filer</Button>
            <Button variant="ghost">Skann fra arkiv</Button>
          </div>
        </div>
      ) : (
        <div className={`${styles.zone} ${styles.readOnlyZone}`}>
          <p className={styles.title}>Opplasting deaktivert</p>
          <p className={styles.hint}>Du har kun lesetilgang til denne saken og kan ikke laste opp filer.</p>
        </div>
      )}

      {recentUploads.length > 0 ? (
        <div className={styles.recent}>
          <div className={styles.recentHeader}>
            <span className={styles.recentLabel}>Nylig lastet opp</span>
            <span className={styles.recentCount}>{recentUploads.length} filer</span>
          </div>
          <ul className={styles.recentList}>
            {recentUploads.map((file) => (
              <li key={file.id} className={styles.recentItem}>
                <div className={styles.thumb}>
                  {file.pdfSrc ? (
                    <PdfThumbnail pdfSrc={file.pdfSrc} className={styles.thumbImg} />
                  ) : (
                    <span className={styles.thumbFallback}>PDF</span>
                  )}
                </div>
                <div className={styles.fileMeta}>
                  <span className={styles.fileName}>{file.name}</span>
                  <span className={styles.fileDetail}>
                    {file.size} · <span className="mono">{file.uploadedAt}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
