# Tigna – Design system for utvikling

Praktisk referanse for frontend som speiler implementasjonen i repoet (Vite + React + CSS Modules + CSS custom properties).

Merkevare og tone finnes i [`BRAND.md`](BRAND.md).

---

## Tokens

### Kildefiler

| Kilde | Beskrivelse |
| --- | --- |
| [`src/styles/tokens.css`](src/styles/tokens.css) | Alle `--*` variabler importert fra `main.tsx` |
| [`src/tokens/tokens.json`](src/tokens/tokens.json) | Maskinlesbar kopi – kan importeres av scripts eller dokumentasjon |

### Farger → CSS-variabler

**Canvas**

- `--bg-canvas`, `--bg-surface`, `--bg-muted`, `--bg-elevated`

**Primær**

- `--primary-50`, `--primary-100`, `--primary-600`, `--primary-700`

**Tekst**

- `--text-strong`, `--text-default`, `--text-muted`, `--text-inverse`

**Border**

- `--border-subtle`, `--border-default`, `--divider`

**Status**

- `--status-*-bg` / `--status-*-fg` der `*` ∈ `ok`, `warn`, `error`, `missing`, `info`

**Assist**

- `--ai-accent`, `--ai-accent-soft`, `--ai-panel-border`

### Typografi → CSS-variabler

- `--font-sans`, `--font-mono`
- `--fs-*`, `--lh-*`, `--fw-*`, `--ls-*` for `h1`, `h2`, `h3`, `body`, `small`, `label`, `table`, `button`

Globale utility-klasser i [`src/styles/global.css`](src/styles/global.css):

- `.h1`, `.h2`, `.h3`, `.small`, `.label`, `.mono`

### Spacing → `--space-{1,2,3,4,5,6,8,10,14,18}`

### Radius → `--radius-{sm,md,lg}`

### Shadows → `--shadow-{sm,md,focus}`

`--shadow-focus` er synonym med `--focus-ring` (tilgjengelig fokus).

### Z-index → `--z-{base,sticky,dropdown,overlay,modal}`

### Komponent-layout

- `--sidebar-width` (`240px`)
- `--ai-panel-width` (`min(360px, 30vw)`)
- `--top-nav-height` (`52px`)

### States

- `--state-hover-overlay`, `--state-active-overlay`
- `--state-disabled-opacity`
- `--transition-fast`

---

## Arkitektur for komponenter

Alle komponenter ligger under [`src/components/`](src/components/) med **CSS Modules** (`*.module.css`).

Importer CSS tokens ikke på nytt per modul – de arves fra `:root`.

---

## Komponent-API

### `Button`

```tsx
import { Button } from './components/Button';

<Button variant="primary | secondary | ghost" disabled?>
  Tekst
</Button>
```

Styling: [`Button.module.css`](src/components/Button.module.css).

### `StatusBadge`

```tsx
import { StatusBadge } from './components/StatusBadge';

<StatusBadge variant="ok | warn | error | missing | info">Tekst</StatusBadge>
```

### `Alert`

```tsx
import { Alert } from './components/Alert';

<Alert tone="warn | error | info" title="…">
  Valgfritt barn – brødtekst
</Alert>
```

### `Card`

```tsx
import { Card } from './components/Card';

<Card flat? title? description? actions?>
  Innhold
</Card>
```

`flat` reduserer radius og gjør kort mer «dense» i grids.

### `TopNav`

```tsx
<TopNav municipality="…" user="…" />
```

Modultabs er statiske placeholders – koble til routing senere.

### `Sidebar`

```tsx
<Sidebar active="saker | akt | kostnader | soknad | revisjon" onNavigate?={(key) => …} />
```

### `CaseHeader`

```tsx
<CaseHeader title caseId statusBadge={<StatusBadge … />} deadlines?={[{label,value}]} />
```

### `PersonCard`

```tsx
<PersonCard fields={[{label,value,mono?}]} />
```

### `DocumentCard`

```tsx
<DocumentCard title variant statusLabel uploadedAt? note? />
```

### `ChecklistItem`

```tsx
<ChecklistItem title hint? checked onToggle? trailing? />
```

### `CostTable`

```tsx
<CostTable rows={[{post,period,amountNok,basis}]} />
```

Beløp formateres med `Intl.NumberFormat('nb-NO')`.

### `ApprovalTimeline`

```tsx
<ApprovalTimeline steps={[{title,at,actor,detail?}]} />
```

### `AuditLog`

```tsx
<AuditLog entries={[{at,actor,action}]} />
```

### `FileUpload`

```tsx
<FileUpload title? hint? />
```

### `AIPanel`

```tsx
<AIPanel
  missing={[{title,body,source?}]}
  risks={…}
  recommendations={…}
/>
```

Assist-panelet har `aria-label="Tigna Assist"`.

---

## Sidestruktur / demo

[`src/pages/TilskuddssakForPerson.tsx`](src/pages/TilskuddssakForPerson.tsx) viser komposisjon og tilstand:

- `useState` på sjekkliste (`ChecklistRow[]`)
- Faner for godkjenningsflyt vs revisjonsspor
- Sidebar-navigasjon med `scrollIntoView` til seksjoner

Mockdata: [`src/data/mockCase.ts`](src/data/mockCase.ts).

---

## Tilgjengelighet – minimum i v0

- Synlig `:focus-visible` ring (`tokens.css`).
- Assist-panel og alerts har semantiske roller (`aside`, `role="status"` / `role="log"` der relevant).
- Checkbox i sjekkliste har `aria-label` lik tittel.

---

## Videre integrasjon

1. Synk `tokens.json` → Style Dictionary eller Figma Tokens-plugin ved behov.
2. Pakk komponentene til bibliotek (`@tigna/ui`) når API har stabilisert seg.
3. Legg til Storybook for isolerte tilstander (loading/error/disabled).
