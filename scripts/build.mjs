// Generates every file in dist/ and assets/ from colors.json. Run: node scripts/build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const { bands, fallback } = JSON.parse(readFileSync(new URL('colors.json', root), 'utf8'));

const entries = Object.entries(bands);
const all = [...entries, ['no-data', fallback]];
const roles = [['text', 'text'], ['markerBackground', 'marker-bg'], ['markerForeground', 'marker-fg']];
const write = (path, content) => writeFileSync(new URL(path, root), content);
const header = 'LTE ITALY Frequency Color System - generated from colors.json, do not edit';

mkdirSync(new URL('dist/', root), { recursive: true });
mkdirSync(new URL('assets/', root), { recursive: true });

const variables = (prefix) => all.flatMap(([band, c]) =>
    roles.map(([key, name]) => `${prefix}fcs-${band.toLowerCase()}-${name}: ${c[key]};`));

const classes = all.map(([band, c]) => {
    const id = band.toLowerCase();
    return `.fcs-text-${id} { color: var(--fcs-${id}-text); }\n`
        + `.fcs-bg-${id} { background-color: var(--fcs-${id}-text); color: #ffffff; }`;
});

write('dist/fcs.css', `/* ${header} */\n:root {\n    ${variables('--').join('\n    ')}\n}\n\n${classes.join('\n')}\n`);
write('dist/fcs.scss', `// ${header}\n${variables('$').join('\n')}\n`);
write('dist/fcs.js', `// ${header}\nexport const bands = ${JSON.stringify(bands, null, 4)};\n\nexport const fallback = ${JSON.stringify(fallback, null, 4)};\n`);
write('dist/fcs.d.ts', `// ${header}
export interface BandColor {
    technology?: 'LTE' | 'NR';
    frequency?: string;
    name: string;
    text: string;
    markerBackground: string;
    markerForeground: string;
}
export type Band = ${entries.map(([band]) => `'${band}'`).join(' | ')};
export declare const bands: Record<Band, BandColor>;
export declare const fallback: BandColor;
`);

const rgb = (hex) => [1, 3, 5].map((i) => String(parseInt(hex.slice(i, i + 2), 16)).padStart(3)).join(' ');
write('dist/fcs.gpl', `GIMP Palette\nName: LTE ITALY FCS\nColumns: 3\n# ${header}\n`
    + all.flatMap(([band, c]) => roles.map(([key, name]) => `${rgb(c[key])}\t${band} ${name}`)).join('\n') + '\n');

const row = 34;
const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="${(all.length + 1) * row + 12}" font-family="Helvetica, Arial, sans-serif" font-size="13">`,
    '<rect width="100%" height="100%" fill="#ffffff"/>',
    ...['Band', 'Text / label', 'Marker background', 'Marker foreground'].map((title, i) =>
        `<text x="${[16, 100, 250, 400][i]}" y="24" font-weight="bold" fill="#222222">${title}</text>`),
    ...all.flatMap(([band, c], index) => {
        const y = (index + 1) * row + 4;
        return [
            `<text x="16" y="${y + 18}" font-weight="bold" fill="#222222">${band}</text>`,
            ...roles.flatMap(([key], i) => [
                `<rect x="${100 + i * 150}" y="${y}" width="48" height="26" rx="4" fill="${c[key]}"/>`,
                `<text x="${156 + i * 150}" y="${y + 18}" fill="#222222">${c[key].toUpperCase()}</text>`,
            ]),
        ];
    }),
    '</svg>',
];
write('assets/swatches.svg', svg.join('\n') + '\n');

const table = [
    '| Band | Technology | Frequency | Color | Text / label | Marker background | Marker foreground |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...entries.map(([band, c]) => `| **${band}** | ${c.technology} | ${c.frequency} | ${c.name} | \`${c.text}\` | \`${c.markerBackground}\` | \`${c.markerForeground}\` |`),
    `| No data | - | - | ${fallback.name} | \`${fallback.text}\` | \`${fallback.markerBackground}\` | \`${fallback.markerForeground}\` |`,
].join('\n');
const readme = readFileSync(new URL('README.md', root), 'utf8');
write('README.md', readme.replace(/(<!-- colors:start -->)[\s\S]*(<!-- colors:end -->)/, (_, a, b) => `${a}\n${table}\n${b}`));
