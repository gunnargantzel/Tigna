import { useState } from 'react';

import { Button } from './Button';
import { Card } from './Card';
import type { RegisterCaseInput } from '../data/mockCase';

import styles from './RegisterCaseForm.module.css';

export type RegisterCaseFormProps = {
  onSubmit: (input: RegisterCaseInput) => void;
  onCancel: () => void;
};

const COUNTRIES = ['Afghanistan', 'Irak', 'Syria', 'Eritrea', 'Somalia', 'Ukraina', 'Annet'];

export function RegisterCaseForm({ onSubmit, onCancel }: RegisterCaseFormProps) {
  const [personName, setPersonName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [citizenship, setCitizenship] = useState(COUNTRIES[0]);
  const [arrivalDate, setArrivalDate] = useState('');
  const [quarter, setQuarter] = useState<RegisterCaseInput['quarter']>('Q3');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!personName.trim() || !arrivalDate) return;
    onSubmit({
      personName: personName.trim(),
      birthDate: birthDate || '—',
      citizenship,
      arrivalDate,
      quarter,
    });
  }

  return (
    <Card
      flat
      title="Registrer ny sak"
      description="Opprett tilskuddssak for ny bosatt person. Saken knyttes til deg som saksbehandler med lese- og skrivetilgang."
      actions={
        <Button variant="ghost" type="button" onClick={onCancel}>
          Avbryt
        </Button>
      }
    >
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.grid}>
          <label className={styles.field}>
            <span className="label">Navn</span>
            <input
              className={styles.input}
              type="text"
              value={personName}
              onChange={(e) => setPersonName(e.target.value)}
              placeholder="Fornavn Etternavn"
              required
            />
          </label>

          <label className={styles.field}>
            <span className="label">Fødselsdato</span>
            <input
              className={styles.input}
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
            />
          </label>

          <label className={styles.field}>
            <span className="label">Statsborgerskap</span>
            <select
              className={styles.input}
              value={citizenship}
              onChange={(e) => setCitizenship(e.target.value)}
            >
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.field}>
            <span className="label">Ankomstdato kommune</span>
            <input
              className={styles.input}
              type="date"
              value={arrivalDate}
              onChange={(e) => setArrivalDate(e.target.value)}
              required
            />
          </label>

          <label className={styles.field}>
            <span className="label">Bosettingskvartal</span>
            <select
              className={styles.input}
              value={quarter}
              onChange={(e) => setQuarter(e.target.value as RegisterCaseInput['quarter'])}
            >
              <option value="Q2">Q2 2025</option>
              <option value="Q3">Q3 2025</option>
              <option value="Q4">Q4 2025</option>
            </select>
          </label>
        </div>

        <p className={styles.hint}>
          Det opprettes standard sjekkliste, revisjonsspor og Assist-oppsummering. Du kan laste opp dokumentasjon etter
          registrering.
        </p>

        <div className={styles.actions}>
          <Button variant="secondary" type="button" onClick={onCancel}>
            Avbryt
          </Button>
          <Button variant="primary" type="submit">
            Opprett sak
          </Button>
        </div>
      </form>
    </Card>
  );
}
