import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '..', 'public', 'documents');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function writePdf(name, build) {
  const pdf = await PDFDocument.create();
  await build(pdf);
  const bytes = await pdf.save();
  fs.writeFileSync(path.join(outDir, name), bytes);
  console.log(`Wrote ${name}`);
}

function drawHeader(page, font, bold, title, subtitle, yStart = 780) {
  page.drawText(title, { x: 50, y: yStart, size: 16, font: bold, color: rgb(0.11, 0.16, 0.23) });
  if (subtitle) {
    page.drawText(subtitle, { x: 50, y: yStart - 20, size: 10, font, color: rgb(0.42, 0.47, 0.53) });
  }
  page.drawLine({ start: { x: 50, y: yStart - 32 }, end: { x: 545, y: yStart - 32 }, thickness: 1, color: rgb(0.89, 0.87, 0.82) });
}

await writePdf('flyttehjelp-faktura.pdf', async (pdf) => {
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const page = pdf.addPage([595, 842]);
  drawHeader(page, font, bold, 'Flytt AS', 'TILBUD OG FAKTURA · FAK-2025-0847');
  const lines = [
    'Kunde: Samira Hassan',
    'Beskrivelse: Flytting leilighet 2 -> 3 rom',
    'Inkl. emballasje og baering',
    'Dato: 2025-05-18',
    '',
    'Sum eks. mva:           kr 3 880',
    'Mva 25%:               kr   970',
    'Totalt:                kr 4 850',
    '',
    'Org.nr. 912 345 678',
    'Konto 1234.56.78901',
  ];
  lines.forEach((line, i) => {
    page.drawText(line, { x: 50, y: 700 - i * 22, size: 11, font: line.startsWith('Totalt') ? bold : font });
  });
});

await writePdf('husleiekontrakt.pdf', async (pdf) => {
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  for (let p = 1; p <= 4; p++) {
    const page = pdf.addPage([595, 842]);
    drawHeader(page, font, bold, 'LEIEKONTRAKT', `Standard leieavtale · Side ${p} av 4`);
    const content =
      p === 1
        ? [
            '§ 1 Parter',
            'Utleier: Nordvik Eiendom AS',
            'Leietaker: Samira Hassan',
            '',
            '§ 2 Leieobjekt',
            'Storgata 14, leil. 302, 0182 Oslo',
          ]
        : p === 2
          ? ['§ 3 Leieperiode', '2025-03-01 — 2025-08-31', '', '§ 4 Leie og depositum', 'Manedlig leie: kr 9 150', 'Depositum: kr 18 300']
          : p === 3
            ? ['§ 5 Signaturer', 'Utleier: Signert', 'Leietaker: Signert', '', 'Vedlegg: Plantegning, vilkår']
            : ['Tilleggsinformasjon', 'Kontrakten gjelder tilskuddsperiode Q2 2025.', 'Ved forlengelse kreves tilleggsavtale.'];
    content.forEach((line, i) => {
      page.drawText(line, { x: 50, y: 720 - i * 24, size: 11, font: line.startsWith('§') ? bold : font });
    });
    if (p === 2) {
      page.drawRectangle({ x: 48, y: 668, width: 240, height: 22, color: rgb(0.96, 0.93, 0.84), borderColor: rgb(0.9, 0.7, 0.3), borderWidth: 1 });
      page.drawText('Advarsel: sluttdato before dokumentert periode', { x: 54, y: 674, size: 8, font, color: rgb(0.6, 0.42, 0.12) });
    }
  }
});

await writePdf('introprogram-bekreftelse.pdf', async (pdf) => {
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const page = pdf.addPage([595, 842]);
  drawHeader(page, font, bold, 'NAV Intro', 'BEKREFTELSE PAA OPPSTART · INT-2025-03142');
  ['Deltaker: Samira Hassan (51****98169)', 'Oppstartsdato: 2025-03-10', 'Plan godkjent: Ja', 'Koordinator: Kari Nordmann', '', 'Bekreftet digitalt signert'].forEach(
    (line, i) => page.drawText(line, { x: 50, y: 700 - i * 24, size: 11, font: i === 5 ? bold : font }),
  );
});

await writePdf('timeliste-tolk.pdf', async (pdf) => {
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const page = pdf.addPage([595, 842]);
  drawHeader(page, font, bold, 'TIMELOGG · TOLKETJENESTER', 'SprakTolk AS · april–mai 2025');
  const rows = ['Dato        Oppdrag              Timer', '2025-04-08  Lege · arabisk       2,0', '2025-04-22  NAV mote             1,5', '2025-05-03  Skole mote           2,0', '', 'Sum timer: 5,5 t · Timesats kr 780/t'];
  rows.forEach((line, i) => page.drawText(line, { x: 50, y: 700 - i * 22, size: 10, font: i === 0 ? bold : font, color: rgb(0.17, 0.24, 0.31) }));
});

await writePdf('bosettingsplan.pdf', async (pdf) => {
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const pages = [
    ['BOSETTINGSPLAN 2025', 'IMDi · Enkeltperson · Q2', 'Person: Samira Hassan', 'Ankomst: 2025-03-02'],
    ['Tiltak planlagt', '- Introprogram (pagar)', '- Bolig etablert', '- Tolk – kritisk kommunikasjon'],
    ['Okonomisk ramme Q2', 'Tilskudd bosetting: kr 79 250', 'Refusjon hittil: kr 42 000', 'Godkjent av radmann 2025-03-04'],
  ];
  pages.forEach((lines, pi) => {
    const page = pdf.addPage([595, 842]);
    drawHeader(page, font, bold, lines[0], `Side ${pi + 1} av 3`);
    lines.slice(1).forEach((line, i) => page.drawText(line, { x: 50, y: 720 - i * 24, size: 11, font }));
  });
});

console.log('Done generating PDF documents.');
