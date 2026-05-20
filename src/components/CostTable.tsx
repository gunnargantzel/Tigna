import styles from './CostTable.module.css';

export type CostRow = {
  post: string;
  period: string;
  amountNok: number;
  basis: string;
};

export type CostTableProps = {
  rows: CostRow[];
};

function formatNok(n: number) {
  return new Intl.NumberFormat('nb-NO', {
    style: 'currency',
    currency: 'NOK',
    maximumFractionDigits: 0,
  }).format(n);
}

export function CostTable({ rows }: CostTableProps) {
  const sum = rows.reduce((a, r) => a + r.amountNok, 0);

  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Kostnadspost</th>
            <th className={styles.th}>Periode</th>
            <th className={`${styles.th} ${styles.number}`}>Beløp</th>
            <th className={styles.th}>Dokumentasjonsgrunnlag</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.post}-${r.period}`} className={styles.row}>
              <td className={styles.td}>{r.post}</td>
              <td className={`${styles.td} ${styles.mono}`}>{r.period}</td>
              <td className={`${styles.td} ${styles.mono} ${styles.number}`}>
                {formatNok(r.amountNok)}
              </td>
              <td className={styles.td}>{r.basis}</td>
            </tr>
          ))}
          <tr className={`${styles.row} ${styles.footerRow}`}>
            <td className={styles.td} colSpan={2}>
              Sum godkjent grunnlag (mock)
            </td>
            <td className={`${styles.td} ${styles.mono} ${styles.number}`}>{formatNok(sum)}</td>
            <td className={styles.td} />
          </tr>
        </tbody>
      </table>
    </div>
  );
}
