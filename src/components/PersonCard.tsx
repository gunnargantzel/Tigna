import styles from './PersonCard.module.css';

export type PersonField = {
  label: string;
  value: string;
  mono?: boolean;
};

export type PersonCardProps = {
  fields: PersonField[];
};

export function PersonCard({ fields }: PersonCardProps) {
  return (
    <section className={styles.card} aria-labelledby="person-heading">
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <span id="person-heading" className="label">
          Person i saken
        </span>
      </div>
      <div className={styles.grid}>
        {fields.map((f) => (
          <div key={f.label} className={styles.field}>
            <span className="label">{f.label}</span>
            <span className={f.mono ? styles.monoValue : styles.value}>{f.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
