import { useEffect, useMemo, useRef, useState } from 'react';

import { AIPanel } from '../components/AIPanel';
import { Alert } from '../components/Alert';
import { ApprovalTimeline } from '../components/ApprovalTimeline';
import { AuditLog } from '../components/AuditLog';
import { Card } from '../components/Card';
import { CaseHeader } from '../components/CaseHeader';
import { CaseListView } from '../components/CaseListView';
import { Button } from '../components/Button';
import { RegisterCaseForm } from '../components/RegisterCaseForm';
import { ChecklistItem } from '../components/ChecklistItem';
import { CostTable } from '../components/CostTable';
import { DocumentCard } from '../components/DocumentCard';
import { DocumentViewer } from '../components/DocumentViewer';
import { FileUpload } from '../components/FileUpload';
import { PersonCard } from '../components/PersonCard';
import { Sidebar, type SidebarKey } from '../components/Sidebar';
import { StatusBadge } from '../components/StatusBadge';
import { TopNav } from '../components/TopNav';
import {
  countOpenChecklistItems,
  createNewCase,
  formatNok,
  getOtherCases,
  getOwnCases,
  mockCases,
  type CaseRecord,
  type ChecklistRow,
  type RegisterCaseInput,
} from '../data/mockCase';

import styles from './TilskuddssakForPerson.module.css';

type BottomTab = 'oversikt' | 'revisjon';
type CaseSection = Exclude<SidebarKey, 'saker'>;

function defaultDocId(c: CaseRecord): string {
  return c.documents.find((d) => d.variant === 'warn' || d.variant === 'missing')?.id ?? c.documents[0]?.id ?? '';
}

export type TilskuddssakForPersonProps = {
  onOpenProfile?: () => void;
  onOwnCaseCountChange?: (count: number) => void;
};

export function TilskuddssakForPerson({ onOpenProfile, onOwnCaseCountChange }: TilskuddssakForPersonProps) {
  const [cases, setCases] = useState<CaseRecord[]>(() => [...mockCases]);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [sidebarKey, setSidebarKey] = useState<SidebarKey>('saker');
  const [caseSection, setCaseSection] = useState<CaseSection>('oversikt');
  const [bottomTab, setBottomTab] = useState<BottomTab>('oversikt');
  const [checklists, setChecklists] = useState<Record<string, ChecklistRow[]>>(() =>
    Object.fromEntries(mockCases.map((c) => [c.id, c.checklist.map((row) => ({ ...row }))])),
  );
  const [selectedDocIds, setSelectedDocIds] = useState<Record<string, string>>(() =>
    Object.fromEntries(mockCases.map((c) => [c.id, defaultDocId(c)])),
  );

  const scrollRef = useRef<HTMLDivElement | null>(null);

  const caseOpen = activeCaseId !== null;
  const activeCase = activeCaseId ? cases.find((c) => c.id === activeCaseId) ?? null : null;
  const readOnly = activeCase?.assignment.access === 'read';

  const checklist = activeCaseId ? (checklists[activeCaseId] ?? activeCase?.checklist ?? []) : [];
  const selectedDocId = activeCaseId
    ? (selectedDocIds[activeCaseId] ?? (activeCase ? defaultDocId(activeCase) : ''))
    : '';

  const selectedDocument = useMemo(
    () => activeCase?.documents.find((d) => d.id === selectedDocId) ?? null,
    [activeCase?.documents, selectedDocId],
  );

  const openPoints = countOpenChecklistItems(checklist);

  const ownCases = useMemo(() => getOwnCases(cases), [cases]);
  const otherCases = useMemo(() => getOtherCases(cases), [cases]);

  useEffect(() => {
    onOwnCaseCountChange?.(ownCases.length);
  }, [ownCases.length, onOwnCaseCountChange]);

  const headerBadge = useMemo(() => {
    if (!activeCase) return null;
    return (
      <span style={{ display: 'inline-flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
        {activeCase.statusBadges.map((badge) => (
          <StatusBadge key={badge.label} variant={badge.variant}>
            {badge.label}
          </StatusBadge>
        ))}
      </span>
    );
  }, [activeCase]);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [activeCaseId, sidebarKey, caseSection]);

  function toggleCheck(id: string) {
    if (!activeCaseId || readOnly) return;
    setChecklists((prev) => ({
      ...prev,
      [activeCaseId]: (prev[activeCaseId] ?? []).map((r) => (r.id === id ? { ...r, checked: !r.checked } : r)),
    }));
  }

  function openCase(caseId: string) {
    setActiveCaseId(caseId);
    setCaseSection('oversikt');
    setBottomTab('oversikt');
    setSidebarKey('oversikt');
  }

  function backToList() {
    setActiveCaseId(null);
    setShowRegisterForm(false);
    setSidebarKey('saker');
  }

  function handleRegisterCase(input: RegisterCaseInput) {
    const newCase = createNewCase(input, cases);
    setCases((prev) => [...prev, newCase]);
    setChecklists((prev) => ({
      ...prev,
      [newCase.id]: newCase.checklist.map((row) => ({ ...row })),
    }));
    setSelectedDocIds((prev) => ({
      ...prev,
      [newCase.id]: defaultDocId(newCase),
    }));
    setShowRegisterForm(false);
    openCase(newCase.id);
  }

  function onSidebarNavigate(key: SidebarKey) {
    if (key === 'saker') {
      backToList();
      return;
    }
    if (!caseOpen) return;
    setSidebarKey(key);
    setCaseSection(key);
    if (key === 'revisjon') {
      setBottomTab('revisjon');
    }
  }

  return (
    <div className={styles.shell}>
      <TopNav onProfileClick={onOpenProfile} />

      <div className={styles.workspace}>
        <Sidebar active={sidebarKey} caseOpen={caseOpen} onNavigate={onSidebarNavigate} />

        <div className={styles.mainCol}>
          {!caseOpen ? (
            <header className={styles.listHeader}>
              <div className={styles.listHeaderTop}>
                <h1 className="h2">Saker</h1>
                <Button variant="primary" type="button" onClick={() => setShowRegisterForm(true)}>
                  Registrer ny sak
                </Button>
              </div>
              <p className={styles.listIntro}>
                Velg en sak for å se dokumentasjon og spor. Egne saker kan redigeres; andres saker er kun synlige
                for innsyn.
              </p>
            </header>
          ) : activeCase ? (
            <CaseHeader
              title={activeCase.header.title}
              caseId={activeCase.header.caseId}
              statusBadge={headerBadge}
              deadlines={activeCase.header.deadlines}
              readOnly={readOnly}
              onBack={backToList}
            />
          ) : null}

          <div ref={scrollRef} className={styles.scroll}>
            {!caseOpen ? (
              <>
                {showRegisterForm ? (
                  <RegisterCaseForm
                    onSubmit={handleRegisterCase}
                    onCancel={() => setShowRegisterForm(false)}
                  />
                ) : null}
                <CaseListView ownCases={ownCases} otherCases={otherCases} onSelect={openCase} />
              </>
            ) : activeCase ? (
              <>
                {readOnly ? (
                  <Alert tone="info" title="Kun lesetilgang">
                    Denne saken behandles av {activeCase.assignment.handler}. Du kan se dokumentasjon og revisjonsspor,
                    men ikke gjøre endringer.
                  </Alert>
                ) : null}

                {caseSection === 'oversikt' ? (
                  <>
                    {activeCase.overviewAlert ? (
                      <Alert tone={activeCase.overviewAlert.tone} title={activeCase.overviewAlert.title}>
                        {activeCase.overviewAlert.body}
                      </Alert>
                    ) : null}

                    <PersonCard fields={activeCase.person.fields} />

                    <Card flat title="Tiltak og ansvar" description="Konkrete oppgaver som må lukkes før kontroll.">
                      <div className={styles.stack}>
                        {activeCase.measures.map((m) => (
                          <div key={m.id} className={styles.measureRow}>
                            <div className={styles.measureMeta}>
                              <div
                                style={{ fontWeight: 600, color: 'var(--text-strong)', fontSize: 'var(--fs-small)' }}
                              >
                                {m.title}
                              </div>
                              <div className="small" style={{ color: 'var(--text-muted)' }}>
                                Ansvarlig: {m.owner} · Frist <span className="mono">{m.due}</span>
                              </div>
                            </div>
                            <StatusBadge variant={m.status === 'done' ? 'ok' : 'warn'}>
                              {m.status === 'done' ? 'Utført' : 'Åpen'}
                            </StatusBadge>
                          </div>
                        ))}
                      </div>
                    </Card>

                    <Card flat title="Saksstatus" description="Kort oppsummering av dokumentasjon og økonomi.">
                      <div className={styles.summaryGrid}>
                        <div className={styles.summaryItem}>
                          <span className="label">Dokumentasjon</span>
                          <StatusBadge variant={openPoints === 0 ? 'ok' : 'missing'}>
                            {openPoints === 0 ? 'Komplett' : `${openPoints} åpne punkter`}
                          </StatusBadge>
                        </div>
                        <div className={styles.summaryItem}>
                          <span className="label">Kostnader</span>
                          <span className="mono">{formatNok(activeCase.summary.totalCostsNok)}</span>
                        </div>
                        <div className={styles.summaryItem}>
                          <span className="label">Siste aktivitet</span>
                          <span className="mono small">{activeCase.summary.lastActivity}</span>
                        </div>
                      </div>
                    </Card>
                  </>
                ) : null}

                {caseSection === 'akt' ? (
                  <>
                    <Card
                      flat
                      title="Dokumentasjonssjekkliste"
                      description="Sporet mot krav i sak – ikke juridisk bindende automatikk."
                      actions={
                        <StatusBadge variant={openPoints === 0 ? 'ok' : 'missing'}>
                          {openPoints === 0 ? 'Komplett' : 'Ikke komplett'}
                        </StatusBadge>
                      }
                    >
                      <div className={styles.stack}>
                        {checklist.map((row) => (
                          <ChecklistItem
                            key={row.id}
                            title={row.title}
                            hint={row.hint}
                            checked={row.checked}
                            onToggle={() => toggleCheck(row.id)}
                            disabled={readOnly}
                            trailing={
                              row.checked ? (
                                <StatusBadge variant="ok">OK</StatusBadge>
                              ) : (
                                <StatusBadge variant="missing">Åpen</StatusBadge>
                              )
                            }
                          />
                        ))}
                      </div>
                    </Card>

                    <Card flat title="Nøkkeldokumenter" description="Lett å scanne status på de tyngste vedleggene.">
                      <div className={styles.docSection}>
                        <div className={styles.docGrid}>
                          {activeCase.documents.map((d) => (
                            <DocumentCard
                              key={d.id}
                              title={d.title}
                              variant={d.variant}
                              statusLabel={d.statusLabel}
                              uploadedAt={d.uploadedAt}
                              note={d.note}
                              previewSrc={d.previewSrc}
                              fileName={d.fileName}
                              pages={d.pages}
                              selected={d.id === selectedDocId}
                              onSelect={() =>
                                setSelectedDocIds((prev) => ({ ...prev, [activeCaseId!]: d.id }))
                              }
                            />
                          ))}
                        </div>
                        <DocumentViewer document={selectedDocument} />
                      </div>
                    </Card>

                    <FileUpload recentUploads={activeCase.recentUploads} readOnly={readOnly} />
                  </>
                ) : null}

                {caseSection === 'kostnader' ? (
                  <Card
                    flat
                    title="Kostnadsgrunnlag"
                    description="Tabellarisk oversikt med monospace tall for sporbarhet."
                  >
                    <CostTable rows={activeCase.costs} />
                  </Card>
                ) : null}

                {caseSection === 'soknad' ? (
                  <Card flat title="Søknad og vedtaksinformasjon" description="Forenklet mock av søknadsfelt.">
                    <div
                      className="small"
                      style={{ color: 'var(--text-muted)', display: 'grid', gap: 'var(--space-4)' }}
                    >
                      <div>
                        <span className="label">Formål</span>
                        <div>{activeCase.application.purpose}</div>
                      </div>
                      <div>
                        <span className="label">Referanse</span>
                        <div className="mono">{activeCase.application.reference}</div>
                      </div>
                      <div>
                        <span className="label">Søknadsdato</span>
                        <div className="mono">{activeCase.application.submittedAt}</div>
                      </div>
                      <div>
                        <span className="label">Vedtak</span>
                        <div>{activeCase.application.decision}</div>
                      </div>
                    </div>
                  </Card>
                ) : null}

                {caseSection === 'revisjon' ? (
                  <Card
                    flat
                    title="Spor og kontroller"
                    description="Godkjenningsflyt og revisjonsspor holdes adskilt for å gjøre revisjon lesbar."
                    actions={
                      <div className={styles.tabs} role="tablist" aria-label="Seksjoner for spor">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={bottomTab === 'oversikt'}
                          className={`${styles.tabBtn} ${bottomTab === 'oversikt' ? styles.tabActive : ''}`}
                          onClick={() => setBottomTab('oversikt')}
                        >
                          Godkjenningsflyt
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={bottomTab === 'revisjon'}
                          className={`${styles.tabBtn} ${bottomTab === 'revisjon' ? styles.tabActive : ''}`}
                          onClick={() => setBottomTab('revisjon')}
                        >
                          Revisjonsspor
                        </button>
                      </div>
                    }
                  >
                    {bottomTab === 'oversikt' ? (
                      <ApprovalTimeline steps={activeCase.approvals} />
                    ) : (
                      <AuditLog entries={activeCase.audit} />
                    )}
                  </Card>
                ) : null}
              </>
            ) : null}
          </div>
        </div>

        {caseOpen && activeCase ? (
          <AIPanel
            missing={activeCase.ai.missing}
            risks={activeCase.ai.risks}
            recommendations={activeCase.ai.recommendations}
          />
        ) : null}
      </div>
    </div>
  );
}
