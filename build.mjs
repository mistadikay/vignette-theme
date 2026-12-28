// Builds theme.css from src/. Run: node build.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const here = new URL('.', import.meta.url);
const read = (file, encoding = 'utf8') => readFileSync(new URL(file, here), encoding);
const palettes = JSON.parse(read('src/palettes.json'));
const accents = JSON.parse(read('src/accents.json'));
const defaultVariant = 'stack';

const families = { 'source-serif-4': 'Vignette Serif', 'source-sans-3': 'Vignette Sans', inter: 'Vignette Inter', 'ibm-plex-mono': 'Vignette Mono' };
// The Source fonts are drawn smaller than Inter, so they are scaled up to match it.
const scale = { 'source-serif-4': '109%', 'source-sans-3': '109%' };
const ranges = {
  latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  'latin-ext': 'U+0100-0130, U+0132-0151, U+0154-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF',
  cyrillic: 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116',
};

const fontFace = (file) => {
  const [, font, subset, weight, style] = file.match(/^(.+?)-(latin-ext|latin|cyrillic)-(wght|\d+)-(normal|italic)\.woff2$/);
  return `@font-face {
  font-family: "${families[font]}";
  font-style: ${style};
  font-weight: ${weight === 'wght' ? '200 900' : weight};
  font-display: swap;${scale[font] ? `\n  size-adjust: ${scale[font]};` : ''}
  src: url("data:font/woff2;base64,${read(`src/fonts/${file}`, 'base64')}") format("woff2");
  unicode-range: ${ranges[subset]};
}`;
};

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');

const accentColours = (c) => `--vignette-accent: ${c.accent};
  --vignette-accent-fill: ${c.accentFill};
  --vignette-accent-line: ${c.accentLine};`;

// Amber is the accent of every variant and comes from palettes.json. These replace it.
const accent = (name, theme) => `.theme-${theme}.vignette-accent-${name} {
  ${accentColours(accents[name][theme])}
}`;

// Seamless paper textures, 320px wide. The dark pages and the desk under them use their variant's own. In light mode only
// the slips have one, and the desk has the grain.
const texture = (file) => `url("data:image/webp;base64,${read(`src/${file}.webp`, 'base64')}")`;

const palette = (name, theme) => {
  const c = palettes[name][theme];
  const light = theme === 'light';
  const wash = light ? '72%' : '0%';
  const soft = light
    ? '0 1px 2px rgba(52, 40, 18, 0.1), 0 14px 34px -20px rgba(52, 40, 18, 0.45)'
    : 'inset 0 1px 0 rgba(255, 238, 212, 0.06), 0 1px 2px rgba(0, 0, 0, 0.25), 0 10px 28px -12px rgba(0, 0, 0, 0.5)';
  const pile = `0 4px 0 -2px ${c.alt}, 0 4px 0 -1px ${c.line}, 0 8px 0 -4px ${c.alt}, 0 8px 0 -3px ${c.line}, ${soft}`;
  const selector = [`.theme-${theme}.vignette-${theme}-${name}`];
  if (name === defaultVariant) selector.unshift(`.theme-${theme}`);
  return `${selector.join(',\n')} {
  --vignette-desk: ${c.desk};
  --vignette-desk-text: ${c.deskText};
  --vignette-page: ${c.sheet};
  --vignette-side: ${c.side};
  --vignette-alt: ${c.alt};
  --vignette-line: ${c.line};
  --vignette-ink: ${c.ink};
  --vignette-muted: ${c.muted};
  --vignette-faint: ${c.faint};
  ${accentColours(c)}
  --vignette-second: ${c.second};
  --vignette-mark: ${c.mark};
  --vignette-marker: ${marker(c.mark, light ? '#E3BE62' : '#8A6A24')};
  --vignette-bold: ${c.bold};
  --vignette-italic: ${c.italic};
  --vignette-wash: color-mix(in srgb, ${c.desk} ${wash}, transparent);
  --vignette-shadow: ${name === 'stack' ? pile : soft};
  --vignette-fibre: ${light ? 'none' : texture(`paper/${name}`)};
  --vignette-font-variant: ${palettes[name].font};
${Object.entries(c.hues).map(([hue, hex]) => `  --color-${hue}: ${hex};\n  --color-${hue}-rgb: ${rgb(hex)};`).join('\n')}
}`;
};

// Pictures for the empty new tab, in src/art/<style>-<scene>-<theme>.avif. Each scene belongs to a variant.
// Cut paper has scenes and a setting of its own, the other two styles share theirs.
const shared = { setting: 'scene', scenes: { meadow: 'stack', fells: 'sand', archipelago: 'linen', birches: 'kraft' } };
const styles = {
  paper: { setting: 'paper', scenes: { stockholm: 'stack', cranes: 'sand', village: 'linen', moose: 'kraft' } },
  painted: shared,
  objects: shared,
};
const defaultStyle = 'paper';
const not = (names) => `:not(${names.map((name) => `.${name}`).join(', ')})`;

const art = (style, scene, theme) => {
  const { setting, scenes } = styles[style];
  const isStyle = style === defaultStyle
    ? not([...Object.keys(styles).filter((s) => s !== style).map((s) => `vignette-art-${s}`), 'vignette-art-off'])
    : `.vignette-art-${style}`;
  const variant = scenes[scene];
  const isVariant = variant === defaultVariant
    ? not(Object.values(scenes).filter((v) => v !== variant).map((v) => `vignette-${theme}-${v}`))
    : `.vignette-${theme}-${variant}`;
  const isScene = `:is(.vignette-${setting}-${scene}, ${not(Object.keys(scenes).map((s) => `vignette-${setting}-${s}`))}${isVariant})`;
  return `.theme-${theme}:not(.is-mobile)${isStyle}${isScene} .mod-root .workspace-leaf-content[data-type="empty"] .empty-state::before {
  background-image: url("data:image/avif;base64,${read(`src/art/${style}-${scene}-${theme}.avif`, 'base64')}");
}`;
};

// The leaf and the feather for panels with nothing to show.
const small = (name) => ['light', 'dark'].map((theme) => `.theme-${theme} {
  --vignette-${name}: url("data:image/webp;base64,${read(`src/art/${name}-${theme}.webp`, 'base64')}");
}`).join('\n\n');

// A highlight as a marker stroke, cut in nine by border-image: ends 40 wide, edges 12 high. The edges are at the same
// height where the ends begin, so the pieces that the editor cuts a highlight into still line up.
const marker = (fill, pool) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="80" viewBox="0 0 240 80"><path d="M22 5C28 4 34 7 40 7C90 9 150 4 200 6C214 7 224 3 231 7C237 10 234 18 232 26C229 40 230 52 225 64C222 71 214 74 200 73C150 70 90 76 40 74C28 73 16 77 10 72C4 67 7 60 9 52C12 40 11 26 15 14C16 9 18 6 22 5Z" fill="${fill}"/><path d="M23 12C27 11 28 15 27 21C24 36 24 50 20 64C18 69 13 69 13 63C15 48 17 34 19 19C20 15 20 13 23 12Z" fill="${pool}" opacity=".3"/></svg>`)}")`;

const icon = (paths) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`)}")`;

const picture = (viewBox, paths, extra = '') => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${extra}>${paths}</svg>`).replace(/\(/g, '%28').replace(/\)/g, '%29')}")`;

// A brush stroke used as a mask: more paint at the start and along the edges, uneven in between, gone at the end.
const stroke = '<linearGradient id="m"><stop stop-color="#fff"/><stop offset=".35" stop-color="#fff" stop-opacity=".8"/><stop offset=".72" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
  + '<mask id="k" maskUnits="userSpaceOnUse" x="0" y="0" width="330" height="34"><path d="M0 0H330V34H0Z" fill="url(#m)"/></mask>'
  + '<filter id="f" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".018 .05" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>'
  + '<filter id="t" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".02 .06" numOctaves="3" seed="3" result="n"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.6 0 0 0 -.7"/><feComposite in="SourceGraphic" operator="in"/></filter>'
  + '<g mask="url(#k)"><g filter="url(#f)"><path d="M8 4C60 2 180 4 328 3V31C200 31 90 33 9 30C4 24 4 10 8 4Z" fill-opacity=".5"/><path d="M10 6C80 4 160 7 300 5V28C180 27 90 31 12 28C8 22 8 12 10 6Z" fill-opacity=".3" filter="url(#t)"/><path d="M328 3C180 4 60 2 8 4C4 10 4 24 9 30C90 33 200 31 328 31" fill="none" stroke="#000" stroke-opacity=".28" stroke-width=".9"/></g></g>';

// The line under the open tab's name: a loaded brush pulled from left to right, dry at the end. Also a mask.
const brush = '<filter id="f" x="-2%" y="-30%" width="104%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".03 .2" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter>'
  + '<g filter="url(#f)"><path d="M3 2.4C30 1.4 80 2 128 2.4C160 2.7 182 3.4 197 4.4C182 6.2 160 6.8 130 7.2C84 7.9 32 8.4 4 7.6C1.6 6 1.6 3.6 3 2.4Z" fill-opacity=".78"/><path d="M3 2.6C1.6 4 1.7 6 4 7.5C40 8.3 90 7.8 134 7.1" fill="none" stroke="#000" stroke-opacity=".5" stroke-width=".8"/></g>';

// The pen marks for tasks with another character than x, such as [/] and [!]. One nib draws them all, like the tick.
const { other, ...signs } = JSON.parse(read('src/signs.json'));
const sign = ({ colour, path }) => `--vignette-sign: ${picture('0 0 24 24', `<path d="${path}"/>`)};
  --vignette-sign-colour: var(${colour});`;
const item = (character) => `:is(.task-list-item, .HyperMD-task-line)[data-task="${character.replace('"', '\\"')}"]`;
const signRules = [
  `:is(.task-list-item, .HyperMD-task-line)[data-task] {\n  ${sign(other)}\n}`,
  ...Object.entries(signs).map(([character, mark]) => `/* ${mark.name} */\n${item(character)} {\n  ${sign(mark)}\n}`),
];

// For blue links in a PDF on dark paper: it gives red and green a share of the blue, and keeps only what gets
// lighter, so the paper around the words stays the same.
const linkLight = `${picture('0 0 1 1', '<filter id="f" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix values=".45 0 .55 0 0 0 .35 .65 0 0 0 0 1 0 0 0 0 0 1 0"/><feBlend mode="lighten" in2="SourceGraphic"/></filter>').slice(0, -2)}#f")`;

const assets = `body {
  --vignette-block-fibre: ${texture('paper/light')};
  --vignette-grain: ${texture('grain')};
  --vignette-speckle: ${texture('speckle')};
  --vignette-icon-folder: ${icon('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>')};
  --vignette-icon-file: ${icon('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>')};
  --vignette-brush: ${picture('0 0 200 10', brush, ' width="200" height="10" preserveAspectRatio="none"')};
  --vignette-stroke: ${picture('0 0 330 34', stroke, ' width="330" height="34" preserveAspectRatio="none"')};
  --vignette-pen: ${picture('0 0 120 5', '<path d="M1 3.1C16 1.7 42 1.4 66 1.7C88 2 106 1.9 119 1.1C119.8 1.1 119.8 1.9 119 2.1C104 3.5 84 3.9 62 3.7C40 3.5 18 3.4 1.4 4.2C.4 4.2 .2 3.3 1 3.1Z"/>', ' preserveAspectRatio="none"')};
  --vignette-divider: ${picture('0 0 240 32', '<path d="M8 17.4C30 14.6 58 15.2 92 16.2C96 16.3 97 17.6 92.6 17.9C62 19.2 34 17.2 8 17.4Z" opacity=".8"/><path d="M232 15.6C208 18.4 182 17.6 149 16.4C145 16.2 144 15 148.4 14.7C178 13.6 206 15.8 232 15.6Z" opacity=".8"/><path d="M103 22.6C111 20.6 124 17 137 9.4C138.2 8.8 138.8 9.8 137.8 10.6C126 18.6 113 22.4 103.4 23.6C102.4 23.7 102 22.9 103 22.6Z"/><path transform="translate(112 20.4) rotate(-62) scale(0.95)" d="M0 0C2 -4.6 6.6 -6 12.4 -4.6C12.6 .6 8.6 4 3 2.6Z"/><path transform="translate(121 17.2) rotate(-66) scale(0.85)" d="M0 0C2 -4.6 6.6 -6 12.4 -4.6C12.6 .6 8.6 4 3 2.6Z"/><path transform="translate(118 19) rotate(38) scale(0.9)" d="M0 0C2 -4.6 6.6 -6 12.4 -4.6C12.6 .6 8.6 4 3 2.6Z"/><path transform="translate(127.6 15.2) rotate(30) scale(0.8)" d="M0 0C2 -4.6 6.6 -6 12.4 -4.6C12.6 .6 8.6 4 3 2.6Z"/>')};
  --vignette-link-light: ${linkLight};
  --vignette-tick: ${picture('0 0 24 24', '<path d="M3.2 12.9C4.6 11.6 6 11.9 6.9 13.2C7.9 14.7 8.6 16.2 9.3 17.9C12 11.6 15.8 6.6 21.6 2.6C22.4 2.1 23 2.9 22.4 3.6C17.4 8.8 13.6 14.4 10.9 21C10.4 22.2 8.8 22.2 8.3 21C7 18 5.6 15.6 3.3 14C2.8 13.7 2.8 13.2 3.2 12.9Z"/>')};
}`;

const css = [
  '/* Vignette, a paper theme for Obsidian. Built from src/ by build.mjs: change it there. */',
  `/* @settings\n\n${read('src/settings.yaml').trim()}\n\n*/`,
  ...Object.keys(palettes).flatMap((name) => ['light', 'dark'].map((theme) => palette(name, theme))),
  ...Object.keys(accents).flatMap((name) => ['light', 'dark'].map((theme) => accent(name, theme))),
  read('src/theme.css').trim(),
  read('src/callouts.css').trim(),
  assets,
  ...signRules,
  small('leaf'),
  small('feather'),
  ...Object.entries(styles).flatMap(([style, { scenes }]) => Object.keys(scenes).flatMap((scene) => ['light', 'dark'].map((theme) => art(style, scene, theme)))),
  '/* Fonts: SIL Open Font License 1.1, see src/fonts/LICENSES.txt */',
  ...readdirSync(new URL('src/fonts/', here)).filter((f) => f.endsWith('.woff2')).sort().map(fontFace),
].join('\n\n');

writeFileSync(new URL('theme.css', here), `${css}\n`);
console.log(`theme.css: ${Math.round(css.length / 1024)} KB`);
