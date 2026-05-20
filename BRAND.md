# Tigna – Brandguide og designsystem (v0.1)

Denne guiden beskriver merkevareplattformen og den visuelle identiteten til **Tigna**: en AI-assistert dokumentasjons- og kontrollplattform for kommunal og senere bredere offentlig sektor. Den er skrevet for produkt-, innholds- og utviklingsteam og speiler den kjørende mockupen i [`src/pages/TilskuddssakForPerson.tsx`](src/pages/TilskuddssakForPerson.tsx).

---

## 1. Brandplattform

### Kort beskrivelse av Tigna

Tigna er rolig, strukturert programvare som hjelper kommuner å samle dokumentasjon, kontrollere tilskudd og refusjoner, og etablere **lesbare revisjonsspor** – først innen flyktningtilskudd og IMDi-regelverk, senere utvidbart til flere tilskuddsordninger.

### Formål

Gjøre saksbehandling og økonomisk oppfølging **presis og dokumenterbart**, uten å øke kognitive krav eller introdusere «svarte bokser» som tar beslutninger på vegne av kommunen.

### Misjon

Forene **menneskelig skjønn** og **maskinassistert presisjon** i offentlig forvaltning – slik at kontroll og revisjon blir en naturlig del av arbeidsflyten, ikke en ekstra byrde.

### Visjon

At nordiske kommuner opplever Tigna som **moderne digital infrastruktur**: trygg som offentlig tjeneste, lett som god SaaS, og sterk nok til å tåle revisjon og etterprøving.

### Merkevareløfte

«**Tigna holder orden – du beholder kontrollen.**»  
Assistansen synliggjør mangler, risiko og neste steg. Konklusjon og vedtak forblir **hos kommunen**.

### Verdier

1. **Tillit** – vi designer for sporbarhet og åpenhet, ikke for dramatiske varsler.
2. **Presisjon** – tall, dokumenter og beslutninger skal henge sammen uten støy.
3. **Respekt for rollen** – saksbehandleren er fagperson; teknologien er verktøy.
4. **Nordisk ro** – lav metning, luft og varme flater fremfor dashboards som skriker.
5. **Ansvarlig AI** – assistanse er forklarbar, kildeført og kan ignoreres eller overstyres.

### Personlighet

Tigna er **rolig**, **kompetent**, **varsom** og **tydelig**. Vi uttrykker oss som en pålitelig kollega som dokumenterer – ikke som en konsulent som selger transformerende hype eller som et rigid økonomisystem.

### Tone of voice

- Skriv **klart og konkret**. Én idé per avsnitt.
- Bruk **aktiv verbform**: «Last opp», «Marker som avvent», «Be om oppdatert kontrakt».
- Forklar **hvorfor** noe er et åpent punkt: «fordi kvitteringen mangler i dokumentasjonskjeden».
- Bruk **Assist** om produktfunksjonen – ikke «AI-en» eller «modellen» i brukergrensesnittet.
- Unngå juridisk overdrivelse i mikrotekster – beskriv konsekvenser saklig («øker risiko ved revisjon»).

### Språk – Do / Don’t

**Gjør**

- Bruk ord kommunene bruker: *tilskudd*, *refusjon*, *revisjonsspor*, *dokumentasjonskrav*.
- Skill kontrollbegreper tydelig: **risiko** (usikkerhet) vs **avvik** (brudd/forhold som må lukkes).
- Bruk «**Assist foreslår**» og «**Du bekrefter**» der det er relevant.

**Ikke gjør**

- Ikke overdriv capabilities: «AI-en har avsluttet saken», «FULL AUTOMATION», «ZERO ERRORS».
- Ikke moraliser eller skyldbelast brukeren («Du har glemt …»); si «**Mangler dokument**».
- Ikke bland hype-språk fra konsulentmarkedet («synergy», «game changer», «magic»).
- Ikke antyd automatisert vedtak: Assist gir **aldri** juridisk konklusjon i språket.

---

## 2. Visuell identitet

### Primærfarger (HEX)

| Token | HEX | Bruk |
| --- | --- | --- |
| `primary-600` | `#2F6F6B` | Primær handlinger, aktive tilstander i navigasjon |
| `primary-700` | `#245855` | Hover på primærknapp og sterke lenker |
| `primary-50` | `#E6EFEE` | Diskrete bakgrunner for utvalg |

### Sekundærfarger og støtteflater

| Token | HEX | Bruk |
| --- | --- | --- |
| `bg-canvas` | `#F7F4EE` | App-bakgrunn (varm sand/offwhite) |
| `bg-surface` | `#FFFFFF` | Kort, paneler, dialoger |
| `bg-muted` | `#EFEBE3` | Sekundær bakgrunn for tabelltop og «hvile» |
| `bg-elevated` | `#FAF8F4` | Innfelt innhold som Person-kort |

### Statusfarger

| Status | BG | FG | Bruk |
| --- | --- | --- | --- |
| Godkjent | `#E7F0E9` | `#3F7A5A` | Fullverdig dokumentasjon / lukket kontrollpunkt |
| Risiko | `#F6ECD7` | `#9A6B1F` | Krever oppmerksomhet – ikke nødvendigvis feil |
| Mangler | `#ECE6DA` | `#6A5A3C` | Dokument eller felt mangler – bruk varme nøytraler |
| Avvik | `#F1DDDA` | `#A14A45` | Konkret avvik eller kritisk kontrollfunksjon |
| Info | `#E2EAF1` | `#3D5A78` | Veiledning system/feilmelding uten fare |

### Bakgrunn

Bruk **sand/offwhite** (`bg-canvas`) som default; hvitt (`bg-surface`) i arbeidsflater der innhold skal «hvile».

### Tekst

| Token | HEX |
| --- | --- |
| `text-strong` | `#1B2A3A` |
| `text-default` | `#2C3E50` |
| `text-muted` | `#6A7886` |

### Border / divider

| Token | HEX |
| --- | --- |
| `border-subtle` | `#E4DED2` |
| `border-default` | `#D6CFC0` |

Divider kan også uttrykkes som `rgba(27, 42, 58, 0.08)` for papirtynn linje.

### Fargebruk – regler

1. **Én aksent**: teal (`primary`) er den eneste sterke gjennomgående fargen.
2. **Metning**: hold bakgrunner og status bak lavmettede toner – ingen neon.
3. **Primærknapp**: brukes til én primær handling per kontekst (øverst til høyre i header eller modal).
4. **Status**: kombiner **bakgrunn + tekst** (`bg`/`fg`), ikke kun rød/grønn tekst alene.
5. **Assist-akzent**: `#6E9B96` kun som **smal stripe**, «kicker» eller konturlinje mot AI-panelet – ikke full bredde bakgrunn.

---

## 3. Typografi

### Valgt kombinasjon

**Inter** for alt UI og kontinuerlig tekst.  
**Geist Mono** for tall, ID-er, tabeller, tidspunkter og revisjonsspor – gir sporbar «audit»-følelse uten dystopisk cyber-estetikk.

IBM Plex Sans og Source Sans 3 er gode alternativer senere i dokumentasjon og eksport – men UI-et starter med Inter + Geist Mono.

### Hierarki

| Rolle | Font | Størrelse | Vekt | Ledetekst |
| --- | --- | --- | --- | --- |
| H1 | Inter | 28 px (`1.75rem`) | 600 | `letter-spacing: -0.02em` |
| H2 | Inter | 20 px (`1.25rem`) | 600 | `letter-spacing: -0.015em` |
| H3 | Inter | 16 px (`1rem`) | 600 | `letter-spacing: -0.01em` |
| Brødtekst | Inter | 15 px (`0.9375rem`) | 400 | linjeavstand ~1.55 |
| Litentekst | Inter | 13 px (`0.8125rem`) | 400 | hjelpetekster |
| Labels | Inter | 11 px (`0.6875rem`) | 600 | ALL CAPS + sporlig spacing |
| Tabelltekst | Inter | 14 px (`0.875rem`) | 400–500 | monospace på tallkolonner |
| Knappetekst | Inter | 14 px (`0.875rem`) | 500 | Sentrert |

---

## 4. UI-prinsipper

Tigna skal føles **rolig**, **presist**, **revisjonssikkert**, **menneskelig** og **assistert uten å ta kontroll**.

### Overordnet

- Prioriter lesbar informasjonsarkitektur (Stripe-inspirert) fremfor tetthet uten struktur (ERP/PowerBI-preg).
- Bruk luft og parallelle kolonner (Notion/Figma-inspirert arbeidsflate).
- Aldri dramatiske hero-elementer eller «AI-glød».

### Elementretningslinjer

**Kortdesign**

- Kort har **tynn border** og lys bakgrunn – ikke tunge skygger.
- Én primær informasjon per kort-header.

**Hjørneradius**

- Små kontroller `6px`, kort `10–14px`, aldri pill-formede primærknapper.

**Skygger**

- Bare mikroskygger ved behov (`shadow-sm/md`). Basisflate er flat.

**Spacing**

- 4-punkts grid (`4–72px`). Vertikal ro mellom seksjoner (`24–40px`).

**Layout**

- **Venstremeny** for saklig navigasjon.
- **Toppnavigasjon** for moduler på tvers av virksomhet.
- **Høyre Assist-panel** som sekundær kolonne med forklaring og kilde.

**Navigasjon**

- Korte modulnavn på norsk – ingen hierarkiske rot-undermenyer i første versjon.

**Sidepanel**

- Fast bredde (~360px), særskilt venstre aksentlinje og «Assist» som rolle – ikke chatbobledrama.

**Tabeller**

- Tydelige kolonneoverskrifter i uppercase labels.
- Tall og beløp med monospace og tabularnums der mulig.

**Dokumentvisning**

- Dokumenter presenteres som «kort» med status synlig og spor til revisjonspost ved filhendelse.

**AI-assistent**

- Beslutningslinjen er alltid kommunens; Assist leverer **hypoteser**, **sjekkpunkter** og **kildehint**.
- Mikrotekst: «Assist foreslår – du bekrefter».

**Statusbrikker**

- Badge med bakgrunn + tekst; prioriter «mangler» og «risiko» over dramatiske «ERROR».

**Sjekklister**

- Store trykkflater, checkbox synlig, forklaring linje under.

**Avvikslister**

- Skill fra risiko: avvik har **konsekvens og lukkekrav**, risiko har **oppmerksomhet og utredning**.

---

## 5. Komponentstil (designspesifikasjon)

Disse beskriver måltilstand – referanseimplementasjon i [`src/components/`](src/components/).

### Top navigation (`TopNav`)

Høyde `52px`, hvit bakgrunn, bottom-border divider. Logoord «Tigna» med kvadratisk merke `28×28`. Modulknapper som tekst-tabs med lav kontrast – aktiv tab i `primary-50`. Høyre side: kommune og navn.

### Left sidebar (`Sidebar`)

Bredde `240px`. Seksjoner gruppert med uppercase label «Denne saken». Aktiv punkt med `primary-50` bakgrunn og liten kvadratisk markør.

### Case header (`CaseHeader`)

Padding `24px`. Tittel er semantisk `h1` men visuelt H2-skala for tetthet. Sak-ID i monospace liten tekst. Handlinger gruppert til høyre – sekundær «Eksporter pakke», primær «Marker som klar til kontroll».

### Personkort (`PersonCard`)

Lys elevated bakgrunn med grid layout av felter – labels uppercase smått over verdi.

### Dokumentasjonskort (`DocumentCard`)

Vertikal miniature card med statusbadge øverst til høyre og ISO-dato i monospace liten tekst.

### Sjekklisteelement (`ChecklistItem`)

Tre kolonner: checkbox / tekst / badge eller sekundær kontroll.

### AI-anbefalingspanel (`AIPanel`)

Assist overskrift med sage-teal «kicker». Tre underblokker med liste og monospace kildefelt under hvert punkt.

### Kostnadstabell (`CostTable`)

Header-row med muted bakgrunn. Numeric alignment på beløp. Footer-sum marker med elevated bakgrunn.

### Status badge (`StatusBadge`)

`border-radius 6px`, padding `4×8`, liten tekst medium vekt.

### Primærknapp (`Button` variant primary)

`36px` høyde, padding horisontalt `16px`, tekst `14px` medium. Hover mørkere `primary-700`.

### Sekundærknapp (`Button` variant secondary)

Hvit bakgrunn, `border-default`, hover til `bg-muted`.

### Warning alert (`Alert` tone warn)

Varm bak `status-warn-bg` og diskret amber border – ikke ren rød.

### Approval timeline (`ApprovalTimeline`)

Vertikal timeline med dot og tykk linje rail – ISO timestamp i monospace liten tekst.

### Audit log (`AuditLog`)

Enkel tabular liste med tid og «aktør · handling».

### Fil-opplasting (`FileUpload`)

Stiplet ramme `border-default`, dashed; elevated bakgrunn; diskret primær/sekundær knapper midtstilt.

---

## 6. Produktarkitektur og navngiving

Foreslåtte moduler og anbefaling:

| Opprinnelig navn | Anbefaling | Kommentar |
| --- | --- | --- |
| Tigna Tilskudd | **Behold** | Primær bruksflate |
| Tigna Kontroll | **Behold** | Kontroller og spor |
| Tigna Dokumentasjon | **Tigna Akt** | «Saksakt»– assosiasjon uten ERP-signal |
| Tigna Revisjon | **Behold** | Modul vs revisjonsspor i UI |
| Tigna Innsikt | **Behold** | Oversikter uten BI-støy |
| Tigna AI | **Tigna Assist** | Mindre hype; understreker assistanse |

Intern ordliste:

- «Revisjonsspor» / «audit log» – teknisk og norsk variant kan eksistere side om side i dokumentasjon.
- «Assist» – samlebetegnelse i UI.

---

## 7. Første skjermbilde – «Tilskuddssak for person»

Dette er landingsskjermbildet i demoappen (`TilskuddssakForPerson.tsx`).

### Overordnet layout

Tre kolonner: venstre meny (`240px`), midtstilt arbeidsflate (flex grow), høyre Assist-panel (`360px` clamp). Top navigation sticky.

### Venstremeny

Punkter: **Saker**, **Akt**, **Kostnader**, **Søknad**, **Revisjon**. Akt er aktiv siden dokumentasjonssjekklisten er i fokus. Klikk på Revisjon åpner fanen «Revisjonsspor» og scroller ned.

### Top case-seksjon

Viser personsakens navn («Tilskuddssak for person»), system-ID (`TG-…`), tre badges («Under dokumentasjon», «3 åpne dokumentasjonspunkter», «Assist aktiv»), og nøkkeldatoer for refusjon og dokumentasjon.

### Hovedinnhold

1. Warning-alert om husleiekontrakt-risiko – forklarer hvorfor «avvent» er saklig grunnlag.
2. Personkort med bosettingsinformasjon – sensitiv informasjon maskeres der det er relevant (demo).
3. To kolonnet grid:
   - Venstre: dokumentasjonssjekkliste med checkbox og åpen/lukket badges.
   - Høyre: tiltaksliste med ansvar og frist – åpen vs utført status.
4. «Nøkkeldokumenter» grid med dokumentkort og status (godkjent, mangler, risiko).
5. Kostnadstabell introprogram/tolk/bolig med basisfelt og summeringsrad.
6. Fil-opplastingssone – neutral onboarding til videre dokumentasjon.
7. Forenklet «Søknad og vedtaksinformasjon» med referansefelter mot type sak.

### Nederste spor og kontroller

Card «Spor og kontroller» med faner:

- «Godkjenningsflyt» – vertikal timeline av registrerte hendelser med aktør og forklaring.
- «Revisjonsspor» – tabellarisk audit-logg med tid og tekstlig beskrivelse.

### Høyre Assist-panel

Tre lister:

1. Mangler og åpne punkter – konkret på dokument og sporbarhet.
2. Risiko og usikkerhet – forklarer konsekvens ved revisjon/kontroll.
3. Anbefalte tiltak – beskriver neste dokumenterbare steg og malreferanser.

Disclaimer øverst understreker at Assist ikke vedtar på vegne av kommunen.

---

## 8. Design tokens og kildekode

Implementerte tokens:

- CSS custom properties: [`src/styles/tokens.css`](src/styles/tokens.css)
- Maskinlesbar JSON: [`src/tokens/tokens.json`](src/tokens/tokens.json)

Utviklere finner komponentkontrakter og mapping i [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md).

---

## Kontakt og videre arbeid

- Neste iterasjon kan introdusere mørk modus kun hvis kommuner etterspør det – ikke antatt default.
- Ikoner bør forbli monotone strok (`currentColor`) og ikke konkurrere med statusfarger.
