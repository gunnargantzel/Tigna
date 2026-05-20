import { StatusBadge } from './StatusBadge';
import { formatNok, type CaseRecord } from '../data/mockCase';

import styles from './CaseListView.module.css';

export type CaseListViewProps = {
  ownCases: CaseRecord[];
  otherCases: CaseRecord[];
  onSelect: (caseId: string) => void;
};

function CaseRow({ item, onSelect }: { item: CaseRecord; onSelect: (id: string) => void }) {
  const status = item.statusBadges[0];
  const isWrite = item.assignment.access === 'write';

  return (
    <button type="button" className={styles.row} onClick={() => onSelect(item.id)}>
      <div className={styles.person}>
        <span className={styles.personName}>{item.personName}</span>
        <span className={`${styles.caseId} mono`}>{item.id}</span>
      </div>
      <div className={styles.handler}>
        <span className="label">Saksbehandler</span>
        <span>{item.assignment.handler}</span>
      </div>
      <div className={styles.status}>
        {status ? <StatusBadge variant={status.variant}>{status.label}</StatusBadge> : null}
      </div>
      <div className={styles.amount}>
        <span className="label">Kostnader</span>
        <span className="mono">{formatNok(item.summary.totalCostsNok)}</span>
      </div>
      <div className={styles.access}>
        <StatusBadge variant={isWrite ? 'ok' : 'info'}>{isWrite ? 'Les · skriv' : 'Kun les'}</StatusBadge>
      </div>
      <span className={styles.openAction}>Åpne sak →</span>
    </button>
  );
}

function CaseGroup({
  title,
  description,
  cases,
  onSelect,
}: {
  title: string;
  description: string;
  cases: CaseRecord[];
  onSelect: (id: string) => void;
}) {
  if (cases.length === 0) return null;

  return (
    <section className={styles.group}>
      <div className={styles.groupHeader}>
        <h3 className={styles.groupTitle}>{title}</h3>
        <p className={styles.groupDesc}>{description}</p>
      </div>
      <div className={styles.table}>
        <div className={`${styles.row} ${styles.headerRow}`} aria-hidden>
          <span>Person / sak</span>
          <span>Saksbehandler</span>
          <span>Status</span>
          <span>Kostnader</span>
          <span>Tilgang</span>
          <span />
        </div>
        {cases.map((c) => (
          <CaseRow key={c.id} item={c} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}

export function CaseListView({ ownCases, otherCases, onSelect }: CaseListViewProps) {
  return (
    <div className={styles.wrap}>
      <CaseGroup
        title="Mine saker"
        description="Saker du er ansvarlig for – du kan registrere dokumentasjon, endre status og føre saken videre."
        cases={ownCases}
        onSelect={onSelect}
      />
      <CaseGroup
        title="Andres saker"
        description="Saker andre saksbehandlere jobber med – du kan se dokumentasjon og spor, men ikke gjøre endringer."
        cases={otherCases}
        onSelect={onSelect}
      />
    </div>
  );
}
