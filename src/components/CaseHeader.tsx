import type { ReactNode } from 'react';

import { Button } from './Button';
import { StatusBadge } from './StatusBadge';

import styles from './CaseHeader.module.css';

export type CaseHeaderProps = {
  title: string;
  caseId: string;
  statusBadge: ReactNode;
  deadlines?: { label: string; value: string }[];
  readOnly?: boolean;
  onBack?: () => void;
};

export function CaseHeader({
  title,
  caseId,
  statusBadge,
  deadlines,
  readOnly = false,
  onBack,
}: CaseHeaderProps) {
  return (
    <header className={styles.wrap}>
      <div className={styles.identity}>
        {onBack ? (
          <button type="button" className={styles.backLink} onClick={onBack}>
            ← Alle saker
          </button>
        ) : null}
        <h1 className="h2">{title}</h1>
        <div className={styles.subline}>
          <span className={styles.caseId}>{caseId}</span>
          {statusBadge}
          <StatusBadge variant={readOnly ? 'info' : 'ok'}>
            {readOnly ? 'Kun les' : 'Les · skriv'}
          </StatusBadge>
        </div>
        {deadlines && deadlines.length > 0 ? (
          <div className={styles.metaRow}>
            {deadlines.map((d) => (
              <div key={d.label} className={styles.metaItem}>
                <span className="label">{d.label}</span>
                <span className="small mono">{d.value}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      <div className={styles.actions}>
        <Button variant="secondary" disabled={readOnly}>
          Eksporter pakke
        </Button>
        <Button variant="primary" disabled={readOnly}>
          Marker som klar til kontroll
        </Button>
      </div>
    </header>
  );
}
