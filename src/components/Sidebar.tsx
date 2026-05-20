import styles from './Sidebar.module.css';

export type SidebarKey = 'saker' | 'oversikt' | 'akt' | 'kostnader' | 'soknad' | 'revisjon';

export type SidebarProps = {
  active: SidebarKey;
  caseOpen: boolean;
  onNavigate?: (key: SidebarKey) => void;
};

const caseSectionItems: { key: Exclude<SidebarKey, 'saker'>; label: string }[] = [
  { key: 'oversikt', label: 'Oversikt' },
  { key: 'akt', label: 'Akt' },
  { key: 'kostnader', label: 'Kostnader' },
  { key: 'soknad', label: 'Søknad' },
  { key: 'revisjon', label: 'Revisjon' },
];

export function Sidebar({ active, caseOpen, onNavigate }: SidebarProps) {
  return (
    <aside className={styles.nav} aria-label="Saksnavigasjon">
      <nav>
        <ul className={styles.sectionList}>
          <li>
            <button
              type="button"
              className={`${styles.item} ${active === 'saker' ? styles.active : ''}`}
              onClick={() => onNavigate?.('saker')}
            >
              <span className={styles.dot} aria-hidden />
              Saker
            </button>
          </li>
        </ul>
      </nav>

      {caseOpen ? (
        <>
          <div className={styles.divider} aria-hidden />
          <div className={`label ${styles.groupLabel}`}>Denne saken</div>
          <nav>
            <ul className={styles.sectionList}>
              {caseSectionItems.map((it) => (
                <li key={it.key}>
                  <button
                    type="button"
                    className={`${styles.item} ${active === it.key ? styles.active : ''}`}
                    onClick={() => onNavigate?.(it.key)}
                  >
                    <span className={styles.dot} aria-hidden />
                    {it.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </>
      ) : null}
    </aside>
  );
}
