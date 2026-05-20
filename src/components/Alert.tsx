import type { ReactNode } from 'react';

import styles from './Alert.module.css';

export type AlertTone = 'warn' | 'error' | 'info';

export type AlertProps = {
  tone: AlertTone;
  title: string;
  children?: ReactNode;
};

function IconWarn() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 8v5m0 3h.01M10.3 4.7 3.8 17.6c-.5 1 .2 2.2 1.4 2.2h13.6c1.2 0 1.9-1.2 1.4-2.2l-6.5-12.9c-.6-1.2-2.2-1.2-2.8 0z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconError() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M15 9l-6 6m0-6 6 6M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconInfo() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 16v-5m0-3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Alert({ tone, title, children }: AlertProps) {
  const toneClass = tone === 'warn' ? styles.warn : tone === 'error' ? styles.error : styles.info;
  const Icon = tone === 'warn' ? IconWarn : tone === 'error' ? IconError : IconInfo;

  return (
    <div className={`${styles.wrap} ${toneClass}`} role="status">
      <Icon />
      <div>
        <p className={styles.title}>{title}</p>
        {children ? <div className={styles.body}>{children}</div> : null}
      </div>
    </div>
  );
}
