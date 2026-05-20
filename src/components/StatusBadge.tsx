import type { ReactNode } from 'react';

import styles from './StatusBadge.module.css';

export type StatusVariant = 'ok' | 'warn' | 'error' | 'missing' | 'info';

export type StatusBadgeProps = {
  variant: StatusVariant;
  children: ReactNode;
};

export function StatusBadge({ variant, children }: StatusBadgeProps) {
  const v =
    variant === 'ok'
      ? styles.ok
      : variant === 'warn'
        ? styles.warn
        : variant === 'error'
          ? styles.error
          : variant === 'missing'
            ? styles.missing
            : styles.info;

  return <span className={`${styles.badge} ${v}`}>{children}</span>;
}
