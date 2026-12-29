// Checks theme.css and the palettes. Run after a build: node test.mjs
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8');
const css = read('theme.css');
const settings = read('src/settings.yaml');
const palettes = JSON.parse(read('src/palettes.json'));
const accents = JSON.parse(read('src/accents.json'));

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
};
const toLab = (rgb) => {
  const [r, g, b] = rgb.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};
const fromLab = ([L, a, b]) => {
  const [l, m, s] = [L + 0.3963377774 * a + 0.2158037573 * b, L - 0.1055613458 * a - 0.0638541728 * b, L - 0.0894841775 * a - 1.291485548 * b].map((v) => v ** 3);
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((v) => Math.min(1, Math.max(0, v))).map((v) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055));
};
// The papers of a block, made the same way as in src/theme.css.
const mix = (a, b, share) => { const [x, y] = [toLab(a), toLab(b)]; return fromLab(x.map((v, i) => v * share + y[i] * (1 - share))); };
const share = (name, theme) => {
  const [, value] = css.match(new RegExp(`\\.theme-${theme} \\{[^}]*--vignette-${name}: (?:color-mix\\(in \\w+, var\\(--vignette-page\\) )?([\\d.]+)%`));
  return Number(value) / 100;
};
const block = (c, theme) => (theme === 'light'
  ? c.sheet.map((v, i) => v * share('block', theme) + [255, 254, 251][i] * (1 - share('block', theme)))
  : mix(c.sheet, c.ink, share('block', theme)));
const blockHead = (c, theme) => (theme === 'light' ? c.alt : mix(c.sheet, c.ink, share('block-head', theme)));

for (const [name, themes] of Object.entries(palettes)) {
  for (const theme of ['light', 'dark']) {
    const c = Object.fromEntries(Object.entries(themes[theme]).filter(([, v]) => typeof v === 'string').map(([k, v]) => [k, channels(v)]));
    const hues = Object.entries(themes[theme].hues).map(([hue, hex]) => [hue, channels(hex)]);

    c.block = block(c, theme);
    c.blockHead = blockHead(c, theme);

    test(`${name} ${theme}: text is readable (4.5 to 1)`, () => {
      const pairs = [
        ['deskText', 'desk'],
        ...['sheet', 'side', 'alt'].flatMap((bg) => ['ink', 'muted', 'faint', 'accent'].map((fg) => [fg, bg])),
        ['second', 'sheet'], ['bold', 'sheet'], ['italic', 'sheet'],
        ['ink', 'mark'], ['accent', 'accentFill'],
        ...['ink', 'muted', 'faint', 'accent'].flatMap((fg) => [[fg, 'block'], [fg, 'blockHead']]),
      ];
      const low = pairs.map(([fg, bg]) => [`${fg} on ${bg}`, contrast(c[fg], c[bg]).toFixed(2)]).filter(([, ratio]) => ratio < 4.5);
      assert.deepEqual(low, []);
    });

    test(`${name} ${theme}: hues are readable on the sheet, in code and as callout titles`, () => {
      const low = [...hues, ['muted', c.muted]].flatMap(([hue, rgb]) => [
        [`${hue} on sheet`, contrast(rgb, c.sheet)],
        [`${hue} on alt`, contrast(rgb, c.alt)],
        [`${hue} on a slip`, contrast(rgb, block(c, theme))],
        [`${hue} as a callout title`, contrast(rgb, blockHead(c, theme))],
      ]).filter(([, ratio]) => ratio < 4.5).map(([pair, ratio]) => `${pair} ${ratio.toFixed(2)}`);
      assert.deepEqual(low, []);
    });
  }
}

test('every picture is offered, and exactly one shows for each choice', () => {
  const shared = ['scene', { meadow: 'stack', fells: 'sand', archipelago: 'linen', birches: 'kraft' }];
  const styles = { paper: ['paper', { stockholm: 'stack', cranes: 'sand', village: 'linen', moose: 'kraft' }], painted: shared, objects: shared };
  const classes = Object.entries(styles).flatMap(([style, [setting, scenes]]) => [`vignette-art-${style}`, ...Object.keys(scenes).map((s) => `vignette-${setting}-${s}`)]);
  for (const value of [...classes, 'vignette-art-off']) {
    assert.ok(settings.includes(`value: ${value}\n`), `${value} is not offered`);
  }
  // Selectors are a list of classes with :not() and one :is(): enough to work out which picture a body gets.
  const rules = [...css.matchAll(/^(\.theme-\S.*?) \.mod-root .*::before \{\n  background-image: url\("data:image\/avif;base64,([\w+/=]+)"/gm)].map((m) => [m[1], m[2]]);
  assert.equal(rules.length, 24);
  assert.equal(new Set(rules.map(([, data]) => data)).size, 24);
  const matches = (selector, classes) => {
    const is = selector.match(/:is\((\.[\w-]+), (.*)\)$/);
    if (is) return matches(selector.slice(0, is.index), classes) && (matches(is[1], classes) || matches(is[2], classes));
    const without = [...selector.matchAll(/:not\(([^)]*)\)/g)].flatMap((m) => m[1].split(', '));
    const needed = selector.replace(/:not\([^)]*\)/g, '').match(/\.[\w-]+/g) ?? [];
    return needed.every((c) => classes.includes(c.slice(1))) && !without.some((c) => classes.includes(c.slice(1)));
  };
  const shown = (...classes) => rules.filter(([selector]) => matches(selector, classes)).map(([, data]) => data);
  const file = (name) => readFileSync(new URL(`src/art/${name}.avif`, import.meta.url), 'base64');
  for (const theme of ['light', 'dark']) {
    assert.deepEqual(shown(`theme-${theme}`), [file(`paper-stockholm-${theme}`)], 'without Style Settings');
    for (const [style, [setting, scenes]] of Object.entries(styles)) {
      for (const [scene, variant] of Object.entries(scenes)) {
        const picked = `vignette-${setting}-${scene}`;
        const other = setting === 'paper' ? 'vignette-scene-birches' : 'vignette-paper-moose';
        const expected = [file(`${style}-${scene}-${theme}`)];
        assert.deepEqual(shown(`theme-${theme}`, `vignette-art-${style}`, `vignette-${setting}-variant`, other, `vignette-${theme}-${variant}`), expected);
        assert.deepEqual(shown(`theme-${theme}`, `vignette-art-${style}`, picked, other, `vignette-${theme}-linen`), expected);
        assert.deepEqual(shown(`theme-${theme}`, 'vignette-art-off', picked), []);
        assert.deepEqual(shown(`theme-${theme}`, 'is-phone', 'vignette-art-off', picked), []);
      }
    }
  }
});

test('every accent is readable in every variant', () => {
  const low = Object.entries(accents).flatMap(([name, themes]) => ['light', 'dark'].flatMap((theme) => Object.entries(palettes).flatMap(([variant, p]) => {
    const { accent, accentFill, accentLine: line } = Object.fromEntries(Object.entries(themes[theme]).map(([k, v]) => [k, channels(v)]));
    const c = Object.fromEntries(['sheet', 'side', 'alt', 'desk'].map((k) => [k, channels(p[theme][k])]));
    return [
      ...['sheet', 'side', 'alt'].map((bg) => [`on ${bg}`, contrast(accent, c[bg]), 4.5]),
      ['on its fill', contrast(accent, accentFill), 4.5],
      ['on a paper slip', contrast(accent, theme === 'light' ? [255, 254, 251] : c.sheet.map((v, i) => v * 0.82 + line[i] * 0.18)), 4.5],
      ['on desk', contrast(accent, c.desk), 3],
    ].filter(([, ratio, least]) => ratio < least).map(([pair, ratio]) => `${name} ${theme}, ${variant}: ${pair} ${ratio.toFixed(2)}`);
  })));
  assert.deepEqual(low, []);
});

test('focus outlines stand out (3 to 1)', () => {
  const low = Object.entries(palettes).flatMap(([name, themes]) => ['light', 'dark'].flatMap((theme) => {
    const c = themes[theme];
    return ['sheet', 'side', 'alt', 'desk'].map((bg) => [`${name} ${theme}: accent on ${bg}`, contrast(channels(c.accent), channels(c[bg]))]);
  })).filter(([, ratio]) => ratio < 3);
  assert.deepEqual(low, []);
});

test('tooltips and messages do not keep the white text Obsidian gives them', () => {
  const rule = css.match(/\.notice,\s*\.tooltip:not\(\.mod-error\),\s*\.cm-tooltip:is\(\.cm-completionInfo, \.cm-tooltip-docstring\)\s*\{([^}]*)\}/);
  assert.match(rule?.[1] ?? '', /color: var\(--vignette-ink\)/);
});

test('buttons and fields look different, and all buttons are drawn the same way', () => {
  const shared = css.match(/\nbutton,\n\.stepper \{([^}]*)\}/)?.[1] ?? '';
  assert.match(shared, /--interactive-normal: color-mix\(in srgb, var\(--vignette-stamp\)/);
  assert.match(shared, /--input-shadow: inset [^;]*var\(--vignette-stamp\)/);
  assert.match(css, /--dropdown-background: var\(--vignette-page\)/);
});

test('the layout is the same in every variant', () => {
  for (const [selector, body] of css.matchAll(/\n(\.theme-(?:light|dark)[^{]*vignette-(?:light|dark)-(?:stack|sand|linen|kraft)[^{]*) \{([^}]*)\}/g)) {
    assert.doesNotMatch(body, /(?:^|\n)\s*(?:--(?:file-line-width|h\d-|line-height|size|radius|input)[\w-]*|width|height|margin|padding|font-size|font-weight|border-width)[\w-]*:/, selector);
  }
  assert.match(css, /--file-line-width: 650px/);
});

test('the words on the main button and on Delete are readable, with every accent', () => {
  const low = Object.entries(palettes).flatMap(([variant, p]) => ['light', 'dark'].flatMap((theme) => {
    const c = Object.fromEntries(['ink', 'desk', 'accent', 'accentFill', 'accentLine'].map((k) => [k, channels(p[theme][k])]));
    const all = { amber: c, ...Object.fromEntries(Object.entries(accents).map(([name, themes]) => [name, Object.fromEntries(Object.entries(themes[theme]).map(([k, v]) => [k, channels(v)]))])) };
    return Object.entries(all).flatMap(([name, a]) => {
      const main = theme === 'light' ? mix(a.accentLine, a.accentFill, 0.74) : a.accent;
      const pressed = theme === 'light' ? mix(main, a.accent, 0.86) : mix(main, c.desk, 0.86);
      const text = theme === 'light' ? c.ink : channels('#191714');
      return [['main', main], ['pressed', pressed]].map(([state, fill]) => [`${variant} ${theme} ${name} ${state}`, contrast(text, fill)]);
    }).concat([[`${variant} ${theme} delete`, contrast(channels('#FFF8EF'), channels(theme === 'light' ? p.light.hues.red : '#B3513E'))]]);
  })).filter(([, ratio]) => ratio < 4.5);
  assert.deepEqual(low, []);
});

test('the words on a stamp button are readable, with every accent, in red, and when pressed', () => {
  // [state, ink in the fill, stamp colour in the words]
  const states = [['rest', 0.05, 1], ['hover', 0.14, 0.65], ['pressed', 0.22, 0.2]];
  for (const [state, fill, words] of states) {
    assert.ok(css.includes(`color-mix(in srgb, var(--vignette-stamp) ${Math.round(fill * 100)}%, transparent)`), state);
    if (words < 1) assert.ok(css.includes(`--text-color: color-mix(in srgb, var(--vignette-stamp) ${Math.round(words * 100)}%, var(--vignette-ink))`), state);
  }
  const over = (a, b, share) => a.map((v, i) => v * share + b[i] * (1 - share));
  const low = Object.entries(palettes).flatMap(([variant, p]) => ['light', 'dark'].flatMap((theme) => {
    const c = Object.fromEntries(['ink', 'sheet', 'side', 'alt', 'accent'].map((k) => [k, channels(p[theme][k])]));
    const hue = css.match(new RegExp(`\\.theme-${theme} \\{[^}]*--vignette-stamp-hue: (\\d+)%`))[1] / 100;
    const stamps = { red: mix(channels(p[theme].hues.red), c.ink, 0.75), amber: over(c.accent, c.ink, hue), ...Object.fromEntries(Object.entries(accents).map(([name, themes]) => [name, over(channels(themes[theme].accent), c.ink, hue)])) };
    return Object.entries(stamps).flatMap(([name, stamp]) => ['sheet', 'side', 'alt'].flatMap((paper) => states.map(([state, fill, words]) =>
      [`${variant} ${theme} ${name} on ${paper} ${state}`, contrast(over(stamp, c.ink, words), over(stamp, c[paper], fill))])));
  })).filter(([, ratio]) => ratio < 4.5);
  assert.deepEqual(low, []);
});

test('the outline of a field is easy to see', () => {
  const low = Object.entries(palettes).flatMap(([variant, p]) => ['light', 'dark'].map((theme) => {
    const [, value] = css.match(new RegExp(`\\.theme-${theme} \\{[^}]*--vignette-field-line: color-mix\\(in srgb, var\\(--vignette-line\\) (\\d+)%, var\\(--vignette-ink\\)\\)`));
    const [line, ink] = [channels(p[theme].line), channels(p[theme].ink)];
    const outline = line.map((v, i) => v * value / 100 + ink[i] * (1 - value / 100));
    return [`${variant} ${theme}`, contrast(outline, channels(p[theme].sheet))];
  })).filter(([, ratio]) => ratio < 3);
  assert.deepEqual(low, []);
});

test('diagrams stand out from the page, and their words are readable, with every accent', () => {
  const over = (x, y, share) => x.map((v, i) => v * share + y[i] * (1 - share));
  const percent = (pattern) => Number(css.match(new RegExp(pattern))[1]) / 100;
  const active = percent('\\.pele-active > rect \\{[^}]*var\\(--vignette-accent-line\\) (\\d+)%');
  const task = percent('\\.pele-task > rect \\{[^}]*var\\(--vignette-accent-line\\) (\\d+)%');
  const urgent = percent('\\.pele-crit > rect \\{[^}]*var\\(--color-red\\) (\\d+)%');
  const low = Object.entries(palettes).flatMap(([variant, p]) => ['light', 'dark'].flatMap((theme) => {
    const c = Object.fromEntries(['ink', 'sheet', 'line', 'faint', 'accentLine'].map((k) => [k, channels(p[theme][k])]));
    const hues = Object.entries(p[theme].hues).map(([hue, hex]) => [hue, channels(hex)]);
    const paint = (name) => percent(`\\.theme-${theme} \\{[^}]*--vignette-${name}: (\\d+)%`);
    const words = theme === 'light' ? c.ink : c.sheet;
    const lines = { amber: c.accentLine, ...Object.fromEntries(Object.entries(accents).map(([name, themes]) => [name, channels(themes[theme].accentLine)])) };
    const pairs = [
      ...hues.flatMap(([hue, rgb]) => ['paint', 'paint-soft'].map((name) => [`words on ${hue} ${name}`, contrast(words, over(rgb, c.sheet, paint(name))), 4.5])),
      ...Object.entries(lines).flatMap(([name, line]) => [['task', task], ['active task', active]].map(([what, share]) => [`words on ${what} ${name}`, contrast(c.ink, over(line, c.sheet, share)), 4.5])),
      ['words on an urgent task', contrast(c.ink, over(channels(p[theme].hues.red), c.sheet, urgent)), 4.5],
    ];
    if (theme === 'dark') {
      const box = over(c.sheet, c.ink, percent('--mermaid-surface: color-mix\\(in srgb, var\\(--vignette-page\\) (\\d+)%'));
      const edge = over(c.line, c.faint, percent('--mermaid-border-color: color-mix\\(in srgb, var\\(--vignette-line\\) (\\d+)%, var\\(--vignette-faint\\)\\);\\n  --mermaid-line-color: var\\(--vignette-ink\\)'));
      pairs.push(['a box on the page', contrast(box, c.sheet), 1.4], ['the edge of a box', contrast(edge, c.sheet), 3], ['words in a box', contrast(c.ink, box), 4.5]);
    }
    return pairs.map(([pair, ratio, least]) => [`${variant} ${theme}: ${pair}`, ratio, least]);
  })).filter(([, ratio, least]) => ratio < least).map(([pair, ratio]) => `${pair} ${ratio.toFixed(2)}`);
  assert.deepEqual(low, []);
});

test('a task with another character than x does not look finished', () => {
  const signs = JSON.parse(read('src/signs.json'));
  for (const character of Object.keys(signs).filter((key) => key !== 'other')) {
    assert.ok(css.includes(`[data-task="${character.replace('"', '\\"')}"] {\n  --vignette-sign: url(`), character);
  }
  assert.match(css, /\[data-task\]:not\(\[data-task="x" i\]\)[^{]*:checked::after \{[^}]*mask: var\(--vignette-sign\)/);
});

test('on a phone, buttons that do not fit go to the next row, so settings cannot be dragged sideways', () => {
  assert.match(css, /\.is-phone \.modal \.setting-item[^{]*> \.setting-item-control \{[^}]*flex-wrap: wrap/);
  assert.match(css, /\.setting-item-control > button[^{]*\{[^}]*min-width: fit-content/);
  assert.match(css, /\.dropdown\.is-measuring \{[^}]*inset-inline-end: 0/);
});

test('works offline: no remote files', () => {
  assert.deepEqual(css.match(/url\(\s*["']?(?!["']?data:)[^)]{0,60}/g) ?? [], []);
  assert.doesNotMatch(css, /@import/);
});

// Obsidian's directory passes a release of 5.17 MB with a warning and fails one of 5.46 MB, so the limit is most likely 5 MiB.
test('the theme is well below the size where the directory fails it', () => {
  const size = readFileSync(new URL('theme.css', import.meta.url)).length;
  assert.ok(size < 4_500_000, `theme.css is ${size} bytes`);
});

test('no !important', () => {
  assert.doesNotMatch(css, /!important/);
});

test('no :has(), Obsidian advises against it', () => {
  assert.doesNotMatch(css, /:has\(/);
});

test('every --vignette-* value that is used is set', () => {
  const set = new Set(css.match(/--vignette-[\w-]+(?=\s*:)/g));
  const withoutFallback = [...css.matchAll(/var\((--vignette-[\w-]+)\)/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(withoutFallback)].filter((name) => !set.has(name)), []);
});

test('every font that is used is in the theme', () => {
  const included = new Set([...css.matchAll(/@font-face \{\s+font-family: "([^"]+)"/g)].map((m) => m[1]));
  const used = [...css.replace(/@font-face \{[^}]*\}/g, '').matchAll(/(?:font[\w-]*|--vignette-font[\w-]*): [^;{}]*?"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(used.length > 0);
  assert.deepEqual([...new Set(used)].filter((font) => !included.has(font)), []);
});

test('every setting has a rule, and every variant and accent is offered in the settings', () => {
  const rules = css.slice(css.indexOf('*/', css.indexOf('@settings')));
  const toggles = [...settings.matchAll(/id: (\S+)\n(?:(?!\n    -)[\s\S])*?type: class-toggle/g)].map((m) => m[1]);
  assert.ok(toggles.length > 0);
  assert.deepEqual(toggles.filter((id) => !rules.includes(`.${id}`)), []);
  for (const id of ['vignette-open-wash', 'vignette-open-corner', 'vignette-open-pen', 'vignette-open-outline']) {
    assert.ok(settings.includes(`value: ${id}`) && rules.includes(`.${id}`), `${id} is not offered or has no rules`);
  }
  for (const name of Object.keys(accents)) {
    assert.ok(settings.includes(`value: vignette-accent-${name}`), `vignette-accent-${name} is not offered`);
    assert.ok(rules.includes(`.vignette-accent-${name}`), `vignette-accent-${name} has no colours`);
  }
  for (const name of Object.keys(palettes)) {
    for (const theme of ['light', 'dark']) {
      assert.ok(settings.includes(`value: vignette-${theme}-${name}`), `vignette-${theme}-${name} is not offered`);
      assert.ok(rules.includes(`.vignette-${theme}-${name}`), `vignette-${theme}-${name} has no colours`);
    }
  }
});

test('Style Settings can read the settings (no colon inside plain text)', () => {
  const broken = settings.split('\n').filter((line) => /^\s*(?:title|label|description): (?!['"]).*:(?:\s|$)/.test(line));
  assert.deepEqual(broken, []);
});

test('everything that is a slip of paper in a note has the same look', () => {
  const slips = css.split('}').filter((rule) => rule.includes('box-shadow: var(--vignette-block-shadow)')).join('\n');
  for (const block of ['.metadata-container', '.embedded-backlinks', '.callout', '.internal-query', '.bases-view', '.file-embed', '.pdf-embed', '.markdown-embed']) {
    assert.ok(slips.includes(block), `${block} is not a slip`);
  }
});
