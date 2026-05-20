import styles from './TopNav.module.css';

export type TopNavProps = {
  municipality?: string;
  user?: string;
  module?: string;
  onProfileClick?: () => void;
  profileActive?: boolean;
};

export function TopNav({
  municipality = 'Eksempel kommune',
  user = 'Kari Nordmann',
  module = 'Tilskudd',
  onProfileClick,
  profileActive = false,
}: TopNavProps) {
  return (
    <header className={styles.bar}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <span className={styles.logoMark} aria-hidden />
          <span>Tigna</span>
        </div>
        <span className={styles.module} aria-current="page">
          {module}
        </span>
      </div>
      <div className={styles.right}>
        <button
          type="button"
          className={`${styles.userBtn} ${profileActive ? styles.userActive : ''}`}
          onClick={onProfileClick}
          aria-current={profileActive ? 'page' : undefined}
          disabled={profileActive || !onProfileClick}
        >
          <span className={styles.userAvatar} aria-hidden>
            {user
              .split(' ')
              .map((part) => part[0])
              .join('')}
          </span>
          <span className={styles.userMeta}>
            <strong>{municipality}</strong>
            <span>{user}</span>
          </span>
        </button>
      </div>
    </header>
  );
}
