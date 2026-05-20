import styles from './ApprovalTimeline.module.css';

export type ApprovalStep = {
  title: string;
  at: string;
  actor: string;
  detail?: string;
};

export type ApprovalTimelineProps = {
  steps: ApprovalStep[];
};

export function ApprovalTimeline({ steps }: ApprovalTimelineProps) {
  return (
    <ol className={styles.list}>
      {steps.map((s, i) => (
        <li key={`${s.at}-${s.title}`} className={styles.item}>
          <div className={styles.rail} aria-hidden>
            <div className={styles.dot} />
            {i < steps.length - 1 ? <div className={styles.line} /> : null}
          </div>
          <div>
            <p className={styles.title}>{s.title}</p>
            <div className={styles.meta}>
              {s.at} · {s.actor}
            </div>
            {s.detail ? <p className={styles.body}>{s.detail}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
