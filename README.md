# Tigna – Brand og UI-demo

Statisk React-demo som implementerer **Tigna** sin merkevare, design tokens og første skjermbilde («Tilskuddssak for person»).

## Dokumentasjon

- [`BRAND.md`](BRAND.md) – brandplattform, visuell identitet, tone of voice, modulnavn og UI-prinsipper
- [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) – tokens og komponent-API for utviklere

## Kom i gang

```bash
npm install
npm run dev
```

Bygg til produksjon:

```bash
npm run build
npm run preview   # valgfritt – test dist lokalt
```

## Teknologi

- Vite + React 18 + TypeScript
- CSS Modules + globale CSS custom properties (`src/styles/tokens.css`)
- Fonter: `@fontsource/inter`, `@fontsource/geist-mono`

## Kart over kildekode

| Mappe | Innhold |
| --- | --- |
| `src/styles/` | Reset, tokens, global typografi |
| `src/components/` | UI-primitiver og mønstre fra brandguide |
| `src/pages/` | Sammensatt demo-side |
| `src/data/` | Realistisk mock-sak |

## Lisens

Privat prosjekt – ikke spesifisert.
