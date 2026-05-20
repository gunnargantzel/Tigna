import { StatusBadge } from './StatusBadge';
import type { StatusVariant } from './StatusBadge';
import { PdfThumbnail } from './PdfThumbnail';

import styles from './DocumentCard.module.css';

export type DocumentCardProps = {
  title: string;
  variant: StatusVariant;
  statusLabel: string;
  uploadedAt?: string;
  note?: string;
  pdfSrc?: string;
  fileName?: string;
  pages?: number;
  selected?: boolean;
  onSelect?: () => void;
};

export function DocumentCard({
  title,
  variant,
  statusLabel,
  uploadedAt,
  note,
  pdfSrc,
  fileName,
  pages,
  selected,
  onSelect,
}: DocumentCardProps) {
  const interactive = Boolean(onSelect);

  return (
    <article
      className={`${styles.wrap} ${selected ? styles.selected : ''} ${interactive ? styles.interactive : ''}`}
      onClick={onSelect}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect?.();
              }
            }
          : undefined
      }
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-pressed={interactive ? selected : undefined}
    >
      <div className={styles.preview}>
        {pdfSrc ? (
          <PdfThumbnail pdfSrc={pdfSrc} alt={title} className={styles.previewImg} />
        ) : (
          <div className={styles.previewEmpty}>
            <span>Ikke lastet opp</span>
          </div>
        )}
        {pages ? <span className={styles.pageBadge}>{pages} s.</span> : null}
      </div>

      <div className={styles.top}>
        <div>
          <h4 className={styles.title}>{title}</h4>
          {fileName ? <div className={`${styles.meta} ${styles.mono}`}>{fileName}</div> : null}
          {note ? <div className={styles.meta}>{note}</div> : null}
        </div>
        <StatusBadge variant={variant}>{statusLabel}</StatusBadge>
      </div>

      <div className={styles.footer}>
        <span className={`${styles.meta} ${styles.mono}`}>
          {uploadedAt ? `Lastet opp ${uploadedAt}` : 'Ikke lastet opp'}
        </span>
      </div>
    </article>
  );
}
