import styles from './AuditLog.module.css';

export type AuditEntry = {
  at: string;
  actor: string;
  action: string;
};

export type AuditLogProps = {
  entries: AuditEntry[];
};

export function AuditLog({ entries }: AuditLogProps) {
  return (
    <div className={styles.wrap} role="log" aria-label="Revisjonsspor">
      {entries.map((e) => (
        <div key={`${e.at}-${e.action}`} className={styles.entry}>
          <div className={styles.time}>{e.at}</div>
          <div className={styles.event}>
            <span className={styles.actor}>{e.actor}</span>
            <span aria-hidden> · </span>
            {e.action}
          </div>
        </div>
      ))}
    </div>
  );
}
