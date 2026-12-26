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

const palette = (name, theme) => {
  const c = palettes[name][theme];
  const light = theme === 'light';
  const wash = light ? '72%' : '0%';
  const soft = light
    ? '0 1px 2px rgba(52, 40, 18, 0.1), 0 14px 34px -20px rgba(52, 40, 18, 0.45)'
    : '0 1px 2px rgba(0, 0, 0, 0.4), 0 18px 40px -20px rgba(0, 0, 0, 0.8)';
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
  --vignette-font-variant: ${palettes[name].font};
  --vignette-heading-weight: ${palettes[name].headingWeight};
${Object.entries(c.hues).map(([hue, hex]) => `  --color-${hue}: ${hex};\n  --color-${hue}-rgb: ${rgb(hex)};`).join('\n')}
}`;
};

// Pictures for the empty new tab, in src/art/<style>-<scene>-<theme>.webp. Each scene belongs to a variant.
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
  background-image: url("data:image/webp;base64,${read(`src/art/${style}-${scene}-${theme}.webp`, 'base64')}");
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

const assets = `body {
  --vignette-grain: url("data:image/png;base64,${read('src/grain.png', 'base64')}");
  --vignette-icon-folder: ${icon('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>')};
  --vignette-icon-file: ${icon('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>')};
}`;

const css = [
  '/* Vignette, a paper theme for Obsidian. Built from src/ by build.mjs: change it there. */',
  `/* @settings\n\n${read('src/settings.yaml').trim()}\n\n*/`,
  ...Object.keys(palettes).flatMap((name) => ['light', 'dark'].map((theme) => palette(name, theme))),
  ...Object.keys(accents).flatMap((name) => ['light', 'dark'].map((theme) => accent(name, theme))),
  read('src/theme.css').trim(),
  read('src/callouts.css').trim(),
  assets,
  small('leaf'),
  small('feather'),
  ...Object.entries(styles).flatMap(([style, { scenes }]) => Object.keys(scenes).flatMap((scene) => ['light', 'dark'].map((theme) => art(style, scene, theme)))),
  '/* Fonts: SIL Open Font License 1.1, see src/fonts/LICENSES.txt */',
  ...readdirSync(new URL('src/fonts/', here)).filter((f) => f.endsWith('.woff2')).sort().map(fontFace),
].join('\n\n');

writeFileSync(new URL('theme.css', here), `${css}\n`);
console.log(`theme.css: ${Math.round(css.length / 1024)} KB`);
