import { useState } from 'react';

import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { TopNav } from '../components/TopNav';
import { useTheme } from '../context/ThemeContext';
import { mockUser } from '../data/mockUser';

import styles from './ProfilePage.module.css';

export type ProfilePageProps = {
  ownCaseCount?: number;
  onBack: () => void;
  onResetTestData?: () => void;
};

export function ProfilePage({ ownCaseCount, onBack, onResetTestData }: ProfilePageProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const { theme, setTheme } = useTheme();

  function handleReset() {
    onResetTestData?.();
    setConfirmReset(false);
  }

  return (
    <div className={styles.shell}>
      <TopNav module="Profil" onProfileClick={undefined} profileActive />

      <main className={styles.main}>
        <header className={styles.header}>
          <button type="button" className={styles.backLink} onClick={onBack}>
            ← Tilbake til saker
          </button>
          <h1 className="h2">Min profil</h1>
          <p className={styles.intro}>Kontoinformasjon og tilganger i Tigna Tilskudd.</p>
        </header>

        <div className={styles.content}>
          <section className={styles.identity} aria-label="Profilbilde og navn">
            <div className={styles.avatar} aria-hidden>
              {mockUser.name
                .split(' ')
                .map((part) => part[0])
                .join('')}
            </div>
            <div>
              <h2 className={styles.name}>{mockUser.name}</h2>
              <p className={styles.role}>{mockUser.role}</p>
              <StatusBadge variant="ok">Aktiv bruker</StatusBadge>
            </div>
          </section>

          <Card flat title="Kontoinformasjon" description="Offentlig ansatt i kommunen.">
            <dl className={styles.fieldGrid}>
              <div className={styles.field}>
                <dt className="label">E-post</dt>
                <dd className={`${styles.value} mono`}>{mockUser.email}</dd>
              </div>
              <div className={styles.field}>
                <dt className="label">Telefon</dt>
                <dd className={styles.value}>{mockUser.phone}</dd>
              </div>
              <div className={styles.field}>
                <dt className="label">Kommune</dt>
                <dd className={styles.value}>{mockUser.municipality}</dd>
              </div>
              <div className={styles.field}>
                <dt className="label">Enhet</dt>
                <dd className={styles.value}>{mockUser.department}</dd>
              </div>
              <div className={styles.field}>
                <dt className="label">Ansatt-ID</dt>
                <dd className={`${styles.value} mono`}>{mockUser.employeeId}</dd>
              </div>
              <div className={styles.field}>
                <dt className="label">Siste innlogging</dt>
                <dd className={`${styles.value} mono`}>{mockUser.stats.lastLogin}</dd>
              </div>
            </dl>
          </Card>

          <div className={styles.grid2}>
            <Card flat title="Mine saker i Tigna" description="Oversikt over aktivitet.">
              <dl className={styles.stats}>
                <div className={styles.stat}>
                  <dt className="label">Egne saker</dt>
                  <dd className={styles.statValue}>{ownCaseCount ?? '—'}</dd>
                </div>
                <div className={styles.stat}>
                  <dt className="label">Åpne tiltak</dt>
                  <dd className={styles.statValue}>{mockUser.stats.openTasks}</dd>
                </div>
              </dl>
            </Card>

            <Card flat title="Roller og tilganger" description="Styrer hva du kan se og endre.">
              <ul className={styles.roleList}>
                {mockUser.roles.map((role) => (
                  <li key={role}>
                    <StatusBadge variant="info">{role}</StatusBadge>
                  </li>
                ))}
              </ul>
              <p className={styles.note}>
                Du har lese- og skrivetilgang til egne saker, og lesetilgang til saker andre behandler i samme
                enhet.
              </p>
            </Card>
          </div>

          <Card flat title="Preferanser" description="Mock av enkle innstillinger.">
            <div className={styles.prefs}>
              <div className={styles.themeBlock}>
                <span className="label">Utseende</span>
                <div className={styles.themeSwitch} role="group" aria-label="Velg utseende">
                  <button
                    type="button"
                    className={`${styles.themeOption} ${theme === 'light' ? styles.themeOptionActive : ''}`}
                    aria-pressed={theme === 'light'}
                    onClick={() => setTheme('light')}
                  >
                    Lyst
                  </button>
                  <button
                    type="button"
                    className={`${styles.themeOption} ${theme === 'dark' ? styles.themeOptionActive : ''}`}
                    aria-pressed={theme === 'dark'}
                    onClick={() => setTheme('dark')}
                  >
                    Mørkt
                  </button>
                </div>
                <p className={styles.themeHint}>Valget lagres i nettleseren og gjelder hele demoen.</p>
              </div>

              <label className={styles.prefRow}>
                <input type="checkbox" defaultChecked />
                <span>Vis Assist-panelet som standard</span>
              </label>
              <label className={styles.prefRow}>
                <input type="checkbox" defaultChecked />
                <span>E-postvarsel ved nye revisjonsposter</span>
              </label>
              <label className={styles.prefRow}>
                <input type="checkbox" />
                <span>Kompakt visning i sakslister</span>
              </label>
            </div>
          </Card>

          {onResetTestData ? (
            <Card flat title="Demo og testdata" description="Nyttig når du har testet registrering og endringer i demoen.">
              <p className={styles.note}>
                Tilbakestiller saker, sjekklister, dokumentvalg og nylig registrerte test-saker til
                utgangspunktet. Endringer du har gjort i demoen fjernes.
              </p>
              {confirmReset ? (
                <div className={styles.resetConfirm}>
                  <p className={styles.resetWarn}>
                    Er du sikker? Alle demo-endringer i denne nettleserøkten slettes.
                  </p>
                  <div className={styles.resetActions}>
                    <Button variant="secondary" type="button" onClick={() => setConfirmReset(false)}>
                      Avbryt
                    </Button>
                    <Button variant="primary" type="button" onClick={handleReset}>
                      Ja, tilbakestill
                    </Button>
                  </div>
                </div>
              ) : (
                <div className={styles.resetActions}>
                  <Button variant="secondary" type="button" onClick={() => setConfirmReset(true)}>
                    Tilbakestill testdata
                  </Button>
                </div>
              )}
            </Card>
          ) : null}

          <div className={styles.actions}>
            <Button variant="primary" onClick={onBack}>
              Tilbake til saker
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
