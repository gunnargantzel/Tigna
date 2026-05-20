import styles from './AIPanel.module.css';

export type AISectionItem = {
  title: string;
  body: string;
  source?: string;
};

export type AIPanelProps = {
  missing: AISectionItem[];
  risks: AISectionItem[];
  recommendations: AISectionItem[];
};

function Section({
  title,
  items,
}: {
  title: string;
  items: AISectionItem[];
}) {
  return (
    <section className={styles.section} aria-label={title}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      <ul className={styles.list}>
        {items.map((it) => (
          <li key={it.title}>
            <p className={styles.itemTitle}>{it.title}</p>
            <p className={styles.itemBody}>{it.body}</p>
            {it.source ? <div className={styles.source}>{it.source}</div> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AIPanel({ missing, risks, recommendations }: AIPanelProps) {
  return (
    <aside className={styles.shell} aria-label="Tigna Assist">
      <div className={styles.accent} aria-hidden />
      <div className={styles.panel}>
        <div className={styles.inner}>
          <header className={styles.header}>
            <div className={styles.kicker}>Assist</div>
            <h2 className={styles.title}>Oppsummering for saksbehandler</h2>
            <p className={styles.disclaimer}>
              Forslag og kontroller er assisterte. Alle konklusjoner og vedtak gjør dere i kommunen – Assist viser
              kilder og åpne punkter slik at dere kan dokumentere hvorfor.
            </p>
          </header>

          <Section title="Mangler og åpne punkter" items={missing} />
          <Section title="Risiko og usikkerhet" items={risks} />
          <Section title="Anbefalte tiltak (neste steg)" items={recommendations} />
        </div>
      </div>
    </aside>
  );
}
