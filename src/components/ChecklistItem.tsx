import type { ReactNode } from 'react';

import styles from './ChecklistItem.module.css';

export type ChecklistItemProps = {
  title: string;
  hint?: string;
  checked: boolean;
  onToggle?: () => void;
  trailing?: ReactNode;
  disabled?: boolean;
};

export function ChecklistItem({ title, hint, checked, onToggle, trailing, disabled }: ChecklistItemProps) {
  return (
    <div className={`${styles.row} ${disabled ? styles.disabled : ''}`}>
      <input
        className={styles.checkbox}
        type="checkbox"
        checked={checked}
        onChange={disabled ? undefined : onToggle}
        disabled={disabled}
        aria-label={title}
      />
      <div className={styles.main}>
        <h4 className={styles.title}>{title}</h4>
        {hint ? <div className={styles.hint}>{hint}</div> : null}
      </div>
      <div>{trailing}</div>
    </div>
  );
}
