import type { AISectionItem } from '../components/AIPanel';
import type { ApprovalStep } from '../components/ApprovalTimeline';
import type { AuditEntry } from '../components/AuditLog';
import type { CostRow } from '../components/CostTable';
import type { PersonField } from '../components/PersonCard';
import type { StatusVariant } from '../components/StatusBadge';

export type ChecklistRow = {
  id: string;
  title: string;
  hint?: string;
  checked: boolean;
};

export type DocumentPreview = {
  id: string;
  title: string;
  variant: 'ok' | 'warn' | 'error' | 'missing' | 'info';
  statusLabel: string;
  uploadedAt?: string;
  note?: string;
  previewSrc?: string;
  fileName?: string;
  pages?: number;
};

export type RecentUpload = {
  id: string;
  name: string;
  size: string;
  uploadedAt: string;
  previewSrc?: string;
};

export type Measure = {
  id: string;
  title: string;
  owner: string;
  due: string;
  status: 'open' | 'done';
};

export type CaseRecord = {
  id: string;
  personName: string;
  assignment: {
    handler: string;
    access: 'read' | 'write';
  };
  header: {
    title: string;
    caseId: string;
    deadlines: { label: string; value: string }[];
  };
  statusBadges: { variant: StatusVariant; label: string }[];
  overviewAlert?: { tone: 'warn' | 'info'; title: string; body: string };
  summary: { totalCostsNok: number; lastActivity: string };
  person: { fields: PersonField[] };
  checklist: ChecklistRow[];
  documents: DocumentPreview[];
  recentUploads: RecentUpload[];
  measures: Measure[];
  costs: CostRow[];
  approvals: ApprovalStep[];
  audit: AuditEntry[];
  ai: {
    missing: AISectionItem[];
    risks: AISectionItem[];
    recommendations: AISectionItem[];
  };
  application: {
    purpose: string;
    reference: string;
    submittedAt: string;
    decision: string;
  };
};

const samiraHassan: CaseRecord = {
  id: 'TG-2025-1847',
  personName: 'Samira Hassan',
  assignment: { handler: 'Kari Nordmann', access: 'write' },
  header: {
    title: 'Tilskuddssak for person',
    caseId: 'TG-2025-1847 · Flyktningtilskudd · Bosetting Q2',
    deadlines: [
      { label: 'Frist refusjon', value: '2025-06-18' },
      { label: 'Siste dokumentasjonsdato', value: '2025-06-12' },
    ],
  },
  statusBadges: [
    { variant: 'warn', label: 'Under dokumentasjon' },
    { variant: 'missing', label: '3 åpne dokumentasjonspunkter' },
    { variant: 'info', label: 'Assist aktiv' },
  ],
  overviewAlert: {
    tone: 'warn',
    title: 'Mulig risiko på husleiekontrakt',
    body: 'Kontraktsluttdato stemmer ikke med dokumentert tilskuddsperiode. Avvent utbetaling til oppdatert avtale er arkivert som revisjonspost.',
  },
  summary: { totalCostsNok: 79250, lastActivity: '2025-05-27 10:21' },
  person: {
    fields: [
      { label: 'Navn', value: 'Samira Hassan' },
      { label: 'Fødselsdato', value: '1998-03-14', mono: true },
      { label: 'Statsborgerskap', value: 'Syria' },
      { label: 'D-nummer', value: '51****98169', mono: true },
      { label: 'Ankomstdato kommune', value: '2025-03-02', mono: true },
      { label: 'Introprogram', value: 'Pågår (plan godkjent)' },
    ],
  },
  checklist: [
    {
      id: 'cl-1',
      title: 'Bekreftelse på oppstart introprogram',
      hint: 'Behov for signatur eller systemsjekk fra NAV Intro.',
      checked: true,
    },
    {
      id: 'cl-2',
      title: 'Timeliste tolk med kontaktinformasjon leverandør',
      hint: 'Koble timelisten til konkret tiltak og deltakelse.',
      checked: false,
    },
    {
      id: 'cl-3',
      title: 'Husleiekontrakt med alle vedlegg',
      hint: 'Signatur begge parter og bankkontonummer for husleie.',
      checked: false,
    },
    {
      id: 'cl-4',
      title: 'Kvittering/depositum ved depositumskrav',
      checked: false,
    },
    {
      id: 'cl-5',
      title: 'Intern kontroll: samstemming mellom kostnad og dokument',
      hint: 'Verifiser at beløp stemmer med kontrakt og faktura.',
      checked: true,
    },
  ],
  documents: [
    {
      id: 'doc-1',
      title: 'Flyttehjelp – tilbud og faktura',
      variant: 'ok',
      statusLabel: 'Godkjent',
      uploadedAt: '2025-05-22',
      note: 'Beløp og leverandør stemmer med tilbud.',
      previewSrc: '/documents/flyttehjelp-faktura.svg',
      fileName: 'flyttehjelp_faktura_2025-05-22.pdf',
      pages: 2,
    },
    {
      id: 'doc-2',
      title: 'Depositum bankkvittering',
      variant: 'missing',
      statusLabel: 'Mangler',
      note: 'Påkrevd ved innflytting med depositum.',
      previewSrc: '/documents/depositum-kvittering.svg',
      fileName: 'depositum_kvittering.pdf',
    },
    {
      id: 'doc-3',
      title: 'Husleiekontrakt (signert)',
      variant: 'warn',
      statusLabel: 'Risiko',
      uploadedAt: '2025-05-26',
      note: 'Kontrakten utløper før tilskuddsperioden er dokumentert.',
      previewSrc: '/documents/husleiekontrakt.svg',
      fileName: 'husleiekontrakt_v3.pdf',
      pages: 4,
    },
    {
      id: 'doc-4',
      title: 'Introprogram – bekreftelse på oppstart',
      variant: 'ok',
      statusLabel: 'Godkjent',
      uploadedAt: '2025-05-01',
      previewSrc: '/documents/introprogram-bekreftelse.svg',
      fileName: 'intro_bekreftelse_NAV.pdf',
      pages: 1,
    },
    {
      id: 'doc-5',
      title: 'Timeliste tolk – april/mai',
      variant: 'warn',
      statusLabel: 'Ufullstendig',
      uploadedAt: '2025-05-20',
      note: 'Mangler kontaktinformasjon til leverandør på vedlegg.',
      previewSrc: '/documents/timeliste-tolk.svg',
      fileName: 'timeliste_spraktolk_apr-mai.pdf',
      pages: 1,
    },
    {
      id: 'doc-6',
      title: 'Bosettingsplan 2025',
      variant: 'ok',
      statusLabel: 'Godkjent',
      uploadedAt: '2025-03-04',
      note: 'Godkjent av rådmann · koblet til søknad.',
      previewSrc: '/documents/bosettingsplan.svg',
      fileName: 'bosettingsplan_2025_q2.pdf',
      pages: 3,
    },
  ],
  recentUploads: [
    {
      id: 'up-1',
      name: 'husleiekontrakt_v3.pdf',
      size: '842 KB',
      uploadedAt: '2025-05-26 15:02',
      previewSrc: '/documents/husleiekontrakt.svg',
    },
    {
      id: 'up-2',
      name: 'timeliste_spraktolk_apr-mai.pdf',
      size: '128 KB',
      uploadedAt: '2025-05-20 11:18',
      previewSrc: '/documents/timeliste-tolk.svg',
    },
  ],
  measures: [
    {
      id: 'm-1',
      title: 'Innhent oppdatert husleiekontrakt som dekker hele perioden',
      owner: 'Saksbehandler',
      due: '2025-06-05',
      status: 'open',
    },
    {
      id: 'm-2',
      title: 'Ettersend depositumskvittering med kontoinnehaver synlig',
      owner: 'Økonomi',
      due: '2025-06-08',
      status: 'open',
    },
    {
      id: 'm-3',
      title: 'Loggfør godkjenning av timeliste tolk',
      owner: 'Tolkkoordinator',
      due: '2025-06-02',
      status: 'done',
    },
  ],
  costs: [
    {
      post: 'Introprogram – tiltaksmidler',
      period: '2025-03 · 2025-05',
      amountNok: 42000,
      basis: 'Plan og bekreftelse på oppstart',
    },
    {
      post: 'Tolk – kritisk kommunikasjon',
      period: '2025-04 · 2025-05',
      amountNok: 9800,
      basis: 'Timeliste + oppdrag',
    },
    {
      post: 'Bolig – husleie og depositum',
      period: '2025-03 · 2025-05',
      amountNok: 27450,
      basis: 'Kontrakt under revisjon · kvittering mangler',
    },
  ],
  approvals: [
    {
      title: 'Søknad registrert',
      at: '2025-03-05 09:14',
      actor: 'Ida Larsen',
      detail: 'Automatisk kobling til bosettingsplan.',
    },
    {
      title: 'Økonomi – første gjennomgang',
      at: '2025-04-02 13:41',
      actor: 'Ole Svendsen',
      detail: 'Mangler dokumentasjon på depositum.',
    },
    {
      title: 'Tolkkoordinator – bekreftelse',
      at: '2025-05-11 08:06',
      actor: 'Nora Berg',
      detail: 'Timeliste godkjent internt.',
    },
  ],
  audit: [
    {
      at: '2025-05-26 15:02',
      actor: 'Samira Hassan',
      action: 'Lastet opp husleiekontrakt_v3.pdf',
    },
    {
      at: '2025-05-26 15:03',
      actor: 'Assist',
      action: 'Flagget mulig risiko: kontraktsluttdato før dokumentert tilskuddsperiode',
    },
    {
      at: '2025-05-26 15:07',
      actor: 'Ida Larsen',
      action: 'Kommentar lagt til saken: «Avvent refusjon til oppdatert kontrakt foreligger»',
    },
    {
      at: '2025-05-27 10:21',
      actor: 'Ole Svendsen',
      action: 'Endret status på kostnadspost «Bolig» til «Under dokumentasjon»',
    },
  ],
  ai: {
    missing: [
      {
        title: 'Depositumskvittering',
        body: 'Kvitteringen mangler som vedlegg til husleiekostnad. Uten den blir dokumentasjonskjeden for bolig usammenhengende ved revisjon.',
        source: 'Sjekkliste · Kostnad «Bolig»',
      },
      {
        title: 'Timeliste tolk med leverandørinfo',
        body: 'Timelisten er ikke komplett for april–mai; Assist finner ikke kontaktinformasjon til leverandør på vedleggene.',
        source: 'Dokumentpakke · NAV Intro koordinator',
      },
      {
        title: 'Prosesspor for husleiekontrakt',
        body: 'Kontrakten er signert, men sluttdato kolliderer med dokumentert tilskuddsperiode. Mangler ny kontrakt eller tilleggsavtale.',
        source: 'Regelhjelp · Tilskudd bosetting',
      },
    ],
    risks: [
      {
        title: 'Refusjon kan avvises delvis',
        body: 'Usammenheng mellom boligkostnad og dokumentasjon øker risiko for korreksjon ved kontroll/etterprøving.',
        source: 'Intern kontrollscore · Middels',
      },
      {
        title: 'Avvik ved revisjon av kontraktsperioder',
        body: 'Hvis kontrakten ikke dekker hele dokumenterte utgiftsperioden, vil revisjon kunne klassifisere utbetaling som ikke dokumentert.',
        source: 'Assist · Kontraktsanalyse',
      },
    ],
    recommendations: [
      {
        title: 'Be om fornyet husleiekontrakt eller tilleggsavtale',
        body: 'Be utleier bekrefte husleie og depositum for perioden dere refunderer. Arkiver ny kontrakt som egen revisjonspost.',
        source: 'Mal · Oppfølgingsbrev utleier',
      },
      {
        title: 'Send samlet innhentingsliste til økonomi og koordinator',
        body: 'Samle depositumskvittering og timeliste i én pakke slik at alle vedlegg har samme sporings-ID til audit-loggen.',
        source: 'Arbeidsflyt · Dokumentpakke',
      },
      {
        title: 'Marker refusjon som «Avvent» til dokumentasjon er komplett',
        body: 'Hold økonomisk status åpen til kontrollpunkt er lukket – dokumenterbart og konsekvent med revisjonsspor.',
        source: 'Beste praksis · Tilskuddskontroll',
      },
    ],
  },
  application: {
    purpose: 'Bosetting og tiltak etter ankomst · Flyktningtilskudd',
    reference: 'IMDi · bosettingsår 2025 · sakstype «enkeltperson»',
    submittedAt: '2025-03-05',
    decision: 'Godkjent bosettingsplan · rådmann 2025-03-04',
  },
};

const omarAlRashid: CaseRecord = {
  id: 'TG-2025-1623',
  personName: 'Omar Al-Rashid',
  assignment: { handler: 'Ida Larsen', access: 'read' },
  header: {
    title: 'Tilskuddssak for person',
    caseId: 'TG-2025-1623 · Flyktningtilskudd · Bosetting Q1',
    deadlines: [
      { label: 'Frist refusjon', value: '2025-05-30' },
      { label: 'Kontroll planlagt', value: '2025-06-03' },
    ],
  },
  statusBadges: [
    { variant: 'ok', label: 'Klar til kontroll' },
    { variant: 'info', label: 'Assist aktiv' },
  ],
  summary: { totalCostsNok: 68500, lastActivity: '2025-05-19 14:08' },
  person: {
    fields: [
      { label: 'Navn', value: 'Omar Al-Rashid' },
      { label: 'Fødselsdato', value: '1985-11-22', mono: true },
      { label: 'Statsborgerskap', value: 'Irak' },
      { label: 'D-nummer', value: '52****44102', mono: true },
      { label: 'Ankomstdato kommune', value: '2025-01-15', mono: true },
      { label: 'Introprogram', value: 'Fullført' },
    ],
  },
  checklist: [
    { id: 'cl-1', title: 'Bekreftelse på oppstart introprogram', checked: true },
    { id: 'cl-2', title: 'Timeliste tolk med kontaktinformasjon leverandør', checked: true },
    { id: 'cl-3', title: 'Husleiekontrakt med alle vedlegg', checked: true },
    { id: 'cl-4', title: 'Kvittering/depositum ved depositumskrav', checked: true },
    { id: 'cl-5', title: 'Intern kontroll: samstemming mellom kostnad og dokument', checked: true },
  ],
  documents: [
    {
      id: 'doc-1',
      title: 'Husleiekontrakt (signert)',
      variant: 'ok',
      statusLabel: 'Godkjent',
      uploadedAt: '2025-02-10',
      previewSrc: '/documents/husleiekontrakt.svg',
      fileName: 'husleiekontrakt_omar.pdf',
      pages: 4,
    },
    {
      id: 'doc-2',
      title: 'Introprogram – bekreftelse på oppstart',
      variant: 'ok',
      statusLabel: 'Godkjent',
      uploadedAt: '2025-01-20',
      previewSrc: '/documents/introprogram-bekreftelse.svg',
      fileName: 'intro_bekreftelse.pdf',
      pages: 1,
    },
    {
      id: 'doc-3',
      title: 'Bosettingsplan 2025',
      variant: 'ok',
      statusLabel: 'Godkjent',
      uploadedAt: '2025-01-18',
      previewSrc: '/documents/bosettingsplan.svg',
      fileName: 'bosettingsplan_q1.pdf',
      pages: 3,
    },
    {
      id: 'doc-4',
      title: 'Timeliste tolk – jan–apr',
      variant: 'ok',
      statusLabel: 'Godkjent',
      uploadedAt: '2025-04-28',
      previewSrc: '/documents/timeliste-tolk.svg',
      fileName: 'timeliste_jan-apr.pdf',
      pages: 1,
    },
  ],
  recentUploads: [
    {
      id: 'up-1',
      name: 'timeliste_jan-apr.pdf',
      size: '96 KB',
      uploadedAt: '2025-04-28 09:44',
      previewSrc: '/documents/timeliste-tolk.svg',
    },
  ],
  measures: [
    {
      id: 'm-1',
      title: 'Planlegg kontrollmøte med økonomi',
      owner: 'Saksbehandler',
      due: '2025-06-03',
      status: 'open',
    },
    {
      id: 'm-2',
      title: 'Eksporter komplett dokumentasjonspakke',
      owner: 'Saksbehandler',
      due: '2025-05-28',
      status: 'done',
    },
  ],
  costs: [
    {
      post: 'Introprogram – tiltaksmidler',
      period: '2025-01 · 2025-04',
      amountNok: 38000,
      basis: 'Plan og fullført intro',
    },
    {
      post: 'Tolk – kritisk kommunikasjon',
      period: '2025-01 · 2025-04',
      amountNok: 11200,
      basis: 'Timeliste godkjent',
    },
    {
      post: 'Bolig – husleie og depositum',
      period: '2025-01 · 2025-04',
      amountNok: 19300,
      basis: 'Kontrakt og kvittering komplett',
    },
  ],
  approvals: [
    {
      title: 'Søknad registrert',
      at: '2025-01-16 10:22',
      actor: 'Ida Larsen',
      detail: 'Automatisk kobling til bosettingsplan.',
    },
    {
      title: 'Dokumentasjon komplett',
      at: '2025-04-29 11:15',
      actor: 'Ole Svendsen',
      detail: 'Alle kostnadsposter har vedlegg.',
    },
    {
      title: 'Markert klar til kontroll',
      at: '2025-05-19 14:08',
      actor: 'Ida Larsen',
      detail: 'Saksbehandler bekreftet komplett pakke.',
    },
  ],
  audit: [
    {
      at: '2025-04-28 09:44',
      actor: 'Omar Al-Rashid',
      action: 'Lastet opp timeliste_jan-apr.pdf',
    },
    {
      at: '2025-04-29 11:15',
      actor: 'Ole Svendsen',
      action: 'Godkjente alle kostnadsposter',
    },
    {
      at: '2025-05-19 14:08',
      actor: 'Ida Larsen',
      action: 'Endret saksstatus til «Klar til kontroll»',
    },
  ],
  ai: {
    missing: [],
    risks: [
      {
        title: 'Ingen åpne avvik',
        body: 'Assist finner ingen manglende dokumentasjon. Kontroll kan gjennomføres uten forbehold.',
        source: 'Intern kontrollscore · Lav',
      },
    ],
    recommendations: [
      {
        title: 'Gjennomfør planlagt kontroll',
        body: 'Dokumentasjonspakken er komplett. Eksporter pakke og marker kontroll som utført etter gjennomgang.',
        source: 'Arbeidsflyt · Kontroll',
      },
    ],
  },
  application: {
    purpose: 'Bosetting og tiltak etter ankomst · Flyktningtilskudd',
    reference: 'IMDi · bosettingsår 2025 · sakstype «enkeltperson»',
    submittedAt: '2025-01-16',
    decision: 'Godkjent bosettingsplan · rådmann 2025-01-18',
  },
};

const fatimaNoori: CaseRecord = {
  id: 'TG-2025-1902',
  personName: 'Fatima Noori',
  assignment: { handler: 'Kari Nordmann', access: 'write' },
  header: {
    title: 'Tilskuddssak for person',
    caseId: 'TG-2025-1902 · Flyktningtilskudd · Bosetting Q2',
    deadlines: [
      { label: 'Frist refusjon', value: '2025-07-10' },
      { label: 'Siste dokumentasjonsdato', value: '2025-07-01' },
    ],
  },
  statusBadges: [
    { variant: 'missing', label: 'Ny sak' },
    { variant: 'missing', label: '5 åpne dokumentasjonspunkter' },
    { variant: 'info', label: 'Assist aktiv' },
  ],
  overviewAlert: {
    tone: 'info',
    title: 'Ny bosetting – dokumentasjon ikke startet',
    body: 'Saken er registrert, men de fleste vedlegg mangler. Assist anbefaler å sende innhentingsliste til person og koordinator tidlig.',
  },
  summary: { totalCostsNok: 12400, lastActivity: '2025-05-15 08:30' },
  person: {
    fields: [
      { label: 'Navn', value: 'Fatima Noori' },
      { label: 'Fødselsdato', value: '2001-07-08', mono: true },
      { label: 'Statsborgerskap', value: 'Afghanistan' },
      { label: 'D-nummer', value: '53****77231', mono: true },
      { label: 'Ankomstdato kommune', value: '2025-05-10', mono: true },
      { label: 'Introprogram', value: 'Ikke oppstartet' },
    ],
  },
  checklist: [
    { id: 'cl-1', title: 'Bekreftelse på oppstart introprogram', checked: false },
    { id: 'cl-2', title: 'Timeliste tolk med kontaktinformasjon leverandør', checked: false },
    { id: 'cl-3', title: 'Husleiekontrakt med alle vedlegg', checked: false },
    { id: 'cl-4', title: 'Kvittering/depositum ved depositumskrav', checked: false },
    { id: 'cl-5', title: 'Intern kontroll: samstemming mellom kostnad og dokument', checked: false },
  ],
  documents: [
    {
      id: 'doc-1',
      title: 'Bosettingsplan 2025',
      variant: 'ok',
      statusLabel: 'Godkjent',
      uploadedAt: '2025-05-12',
      previewSrc: '/documents/bosettingsplan.svg',
      fileName: 'bosettingsplan_fatima.pdf',
      pages: 3,
    },
    {
      id: 'doc-2',
      title: 'Husleiekontrakt (signert)',
      variant: 'missing',
      statusLabel: 'Mangler',
      previewSrc: '/documents/depositum-kvittering.svg',
      fileName: 'husleiekontrakt.pdf',
    },
    {
      id: 'doc-3',
      title: 'Introprogram – bekreftelse på oppstart',
      variant: 'missing',
      statusLabel: 'Mangler',
      previewSrc: '/documents/depositum-kvittering.svg',
      fileName: 'intro_bekreftelse.pdf',
    },
  ],
  recentUploads: [],
  measures: [
    {
      id: 'm-1',
      title: 'Send innhentingsliste til Fatima og bosettingskoordinator',
      owner: 'Saksbehandler',
      due: '2025-05-22',
      status: 'open',
    },
    {
      id: 'm-2',
      title: 'Book oppstartsmøte introprogram',
      owner: 'NAV Intro',
      due: '2025-05-25',
      status: 'open',
    },
    {
      id: 'm-3',
      title: 'Registrer midlertidig bolig i saken',
      owner: 'Boligkoordinator',
      due: '2025-05-20',
      status: 'open',
    },
  ],
  costs: [
    {
      post: 'Bolig – depositum (midlertidig)',
      period: '2025-05',
      amountNok: 12400,
      basis: 'Depositum registrert · kontrakt mangler',
    },
  ],
  approvals: [
    {
      title: 'Søknad registrert',
      at: '2025-05-12 08:15',
      actor: 'Ida Larsen',
      detail: 'Ny sak opprettet etter ankomst.',
    },
    {
      title: 'Bosettingsplan godkjent',
      at: '2025-05-12 10:00',
      actor: 'System',
      detail: 'Automatisk kobling til IMDi-plan.',
    },
  ],
  audit: [
    {
      at: '2025-05-12 08:15',
      actor: 'Ida Larsen',
      action: 'Opprettet sak TG-2025-1902 for Fatima Noori',
    },
    {
      at: '2025-05-15 08:30',
      actor: 'Assist',
      action: 'Genererte innhentingsliste med 5 dokumentasjonspunkter',
    },
  ],
  ai: {
    missing: [
      {
        title: 'Introprogram ikke dokumentert',
        body: 'Det finnes ingen bekreftelse på oppstart. Uten dette kan ikke introkostnader refunderes.',
        source: 'Sjekkliste · Introprogram',
      },
      {
        title: 'Husleiekontrakt mangler',
        body: 'Depositum er registrert som kostnad, men kontrakt er ikke lastet opp.',
        source: 'Kostnad «Bolig» · Regelhjelp',
      },
      {
        title: 'Ingen tolketjenester dokumentert',
        body: 'Forventet behov for tolk ved oppstart er notert i plan, men timeliste foreligger ikke.',
        source: 'Bosettingsplan · Tiltak',
      },
    ],
    risks: [
      {
        title: 'Tidlig fase – høy dokumentasjonsrisiko',
        body: 'Saker uten oppstartsdokumentasjon innen 30 dager etter ankomst har historisk høyere korreksjonsrate.',
        source: 'Assist · Tidsfristanalyse',
      },
    ],
    recommendations: [
      {
        title: 'Send standard innhentingsliste',
        body: 'Bruk mal for nye bosettinger. Inkluder frist, kontaktperson og liste over påkrevde vedlegg.',
        source: 'Mal · Innhentingsbrev ny bosetting',
      },
      {
        title: 'Planlegg koordinert oppstart',
        body: 'Book møte med NAV Intro og boligkoordinator i samme uke for å unngå forsinkelser.',
        source: 'Beste praksis · Oppstart',
      },
    ],
  },
  application: {
    purpose: 'Bosetting og tiltak etter ankomst · Flyktningtilskudd',
    reference: 'IMDi · bosettingsår 2025 · sakstype «enkeltperson»',
    submittedAt: '2025-05-12',
    decision: 'Bosettingsplan godkjent · venter dokumentasjon',
  },
};

export const mockCases: CaseRecord[] = [samiraHassan, fatimaNoori, omarAlRashid];

export const CURRENT_USER = 'Kari Nordmann';

export const defaultCaseId = samiraHassan.id;

/** @deprecated Bruk mockCases og getCaseById */
export const mockCase = samiraHassan;

export function getCaseById(id: string): CaseRecord {
  return mockCases.find((c) => c.id === id) ?? samiraHassan;
}

export function getOwnCases(cases: CaseRecord[] = mockCases, user = CURRENT_USER): CaseRecord[] {
  return cases.filter((c) => c.assignment.handler === user && c.assignment.access === 'write');
}

export function getOtherCases(cases: CaseRecord[] = mockCases, user = CURRENT_USER): CaseRecord[] {
  return cases.filter((c) => c.assignment.handler !== user || c.assignment.access === 'read');
}

export function countOpenChecklistItems(checklist: ChecklistRow[]): number {
  return checklist.filter((row) => !row.checked).length;
}

export function formatNok(amount: number): string {
  return `kr ${amount.toLocaleString('nb-NO')}`;
}

export type RegisterCaseInput = {
  personName: string;
  birthDate: string;
  citizenship: string;
  arrivalDate: string;
  quarter: 'Q2' | 'Q3' | 'Q4';
};

const DEFAULT_CHECKLIST: Omit<ChecklistRow, 'id'>[] = [
  {
    title: 'Bekreftelse på oppstart introprogram',
    hint: 'Behov for signatur eller systemsjekk fra NAV Intro.',
    checked: false,
  },
  {
    title: 'Timeliste tolk med kontaktinformasjon leverandør',
    hint: 'Koble timelisten til konkret tiltak og deltakelse.',
    checked: false,
  },
  {
    title: 'Husleiekontrakt med alle vedlegg',
    hint: 'Signatur begge parter og bankkontonummer for husleie.',
    checked: false,
  },
  { title: 'Kvittering/depositum ved depositumskrav', checked: false },
  {
    title: 'Intern kontroll: samstemming mellom kostnad og dokument',
    hint: 'Verifiser at beløp stemmer med kontrakt og faktura.',
    checked: false,
  },
];

function nextCaseId(existingCases: CaseRecord[]): string {
  const numbers = existingCases
    .map((c) => parseInt(c.id.replace('TG-2025-', ''), 10))
    .filter((n) => !Number.isNaN(n));
  const next = numbers.length > 0 ? Math.max(...numbers) + 1 : 1900;
  return `TG-2025-${next}`;
}

function mockDNumber(): string {
  const tail = String(Math.floor(10000 + Math.random() * 89999));
  return `5${tail.slice(0, 1)}****${tail.slice(1)}`;
}

function addMonths(isoDate: string, months: number): string {
  const d = new Date(isoDate);
  d.setMonth(d.getMonth() + months);
  return d.toISOString().slice(0, 10);
}

function addDays(isoDate: string, days: number): string {
  const d = new Date(isoDate);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function createNewCase(
  input: RegisterCaseInput,
  existingCases: CaseRecord[],
  handler = CURRENT_USER,
): CaseRecord {
  const id = nextCaseId(existingCases);
  const today = new Date().toISOString().slice(0, 10);
  const now = `${today} ${new Date().toTimeString().slice(0, 5)}`;
  const openCount = DEFAULT_CHECKLIST.length;

  return {
    id,
    personName: input.personName.trim(),
    assignment: { handler, access: 'write' },
    header: {
      title: 'Tilskuddssak for person',
      caseId: `${id} · Flyktningtilskudd · Bosetting ${input.quarter}`,
      deadlines: [
        { label: 'Frist refusjon', value: addMonths(input.arrivalDate, 3) },
        { label: 'Siste dokumentasjonsdato', value: addMonths(input.arrivalDate, 2) },
      ],
    },
    statusBadges: [
      { variant: 'missing', label: 'Ny sak' },
      { variant: 'missing', label: `${openCount} åpne dokumentasjonspunkter` },
      { variant: 'info', label: 'Assist aktiv' },
    ],
    overviewAlert: {
      tone: 'info',
      title: 'Ny sak registrert',
      body: 'Saken er opprettet med standard sjekkliste. Assist anbefaler å sende innhentingsliste til person og koordinator.',
    },
    summary: { totalCostsNok: 0, lastActivity: now },
    person: {
      fields: [
        { label: 'Navn', value: input.personName.trim() },
        { label: 'Fødselsdato', value: input.birthDate, mono: true },
        { label: 'Statsborgerskap', value: input.citizenship },
        { label: 'D-nummer', value: mockDNumber(), mono: true },
        { label: 'Ankomstdato kommune', value: input.arrivalDate, mono: true },
        { label: 'Introprogram', value: 'Ikke oppstartet' },
      ],
    },
    checklist: DEFAULT_CHECKLIST.map((row, i) => ({ ...row, id: `cl-${id}-${i + 1}` })),
    documents: [
      {
        id: `doc-${id}-1`,
        title: 'Bosettingsplan 2025',
        variant: 'missing',
        statusLabel: 'Mangler',
        note: 'Knyttes til sak ved godkjenning.',
        previewSrc: '/documents/depositum-kvittering.svg',
        fileName: 'bosettingsplan.pdf',
      },
    ],
    recentUploads: [],
    measures: [
      {
        id: `m-${id}-1`,
        title: `Send innhentingsliste til ${input.personName.trim().split(' ')[0]} og bosettingskoordinator`,
        owner: 'Saksbehandler',
        due: addDays(today, 7),
        status: 'open',
      },
      {
        id: `m-${id}-2`,
        title: 'Book oppstartsmøte introprogram',
        owner: 'NAV Intro',
        due: addDays(today, 14),
        status: 'open',
      },
    ],
    costs: [],
    approvals: [
      {
        title: 'Søknad registrert',
        at: now,
        actor: handler,
        detail: 'Ny sak opprettet manuelt i Tigna.',
      },
    ],
    audit: [
      {
        at: now,
        actor: handler,
        action: `Opprettet sak ${id} for ${input.personName.trim()}`,
      },
      {
        at: now,
        actor: 'Assist',
        action: `Genererte standard sjekkliste med ${openCount} dokumentasjonspunkter`,
      },
    ],
    ai: {
      missing: [
        {
          title: 'Ingen dokumentasjon lastet opp',
          body: 'Saken er ny. Standard sjekkliste er opprettet, men ingen vedlegg er registrert ennå.',
          source: 'Sjekkliste · Ny sak',
        },
        {
          title: 'Introprogram ikke dokumentert',
          body: 'Det finnes ingen bekreftelse på oppstart. Book møte med NAV Intro.',
          source: 'Sjekkliste · Introprogram',
        },
      ],
      risks: [
        {
          title: 'Tidlig fase – dokumentasjon ikke startet',
          body: 'Nye saker uten oppstartsdokumentasjon bør følges opp innen to uker etter registrering.',
          source: 'Assist · Tidsfristanalyse',
        },
      ],
      recommendations: [
        {
          title: 'Send standard innhentingsliste',
          body: 'Bruk mal for nye bosettinger. Inkluder frist, kontaktperson og liste over påkrevde vedlegg.',
          source: 'Mal · Innhentingsbrev ny bosetting',
        },
        {
          title: 'Knytt bosettingsplan',
          body: 'Når plan er godkjent, last den opp som første revisjonspost i saken.',
          source: 'Arbeidsflyt · Dokumentpakke',
        },
      ],
    },
    application: {
      purpose: 'Bosetting og tiltak etter ankomst · Flyktningtilskudd',
      reference: `IMDi · bosettingsår 2025 · sakstype «enkeltperson» · ${input.quarter}`,
      submittedAt: today,
      decision: 'Venter bosettingsplan og dokumentasjon',
    },
  };
}
