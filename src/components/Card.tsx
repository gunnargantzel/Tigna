import type { ReactNode } from 'react';

import styles from './Card.module.css';

export type CardProps = {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  flat?: boolean;
};

export function Card({ title, description, actions, children, flat }: CardProps) {
  return (
    <section className={`${styles.card} ${flat ? styles.flat : ''}`}>
      {(title || description || actions) && (
        <header className={styles.header}>
          <div className={styles.titleBlock}>
            {title ? <div className="h3">{title}</div> : null}
            {description ? (
              <div className="small" style={{ color: 'var(--text-muted)' }}>
                {description}
              </div>
            ) : null}
          </div>
          {actions ? <div>{actions}</div> : null}
        </header>
      )}
      <div className={styles.body}>{children}</div>
    </section>
  );
}
