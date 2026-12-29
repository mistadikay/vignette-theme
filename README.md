# Vignette

A warm, quiet theme for Obsidian that feels like paper. Open an empty tab, and there is a small Swedish landscape at the bottom of the page.

![A note in light mode, and an empty tab with a winter village at night](docs/hero.webp)

## Four papers

Each has a light and a dark side. Choose one for the day and another for the night, if you like.

![The four variants from top to bottom, Stack, Sand, Linen and Kraft, each in light and dark](docs/gallery.webp)

| | Light | Dark | Text font |
|---|---|---|---|
| **Stack** | A pile of sheets on a sandy desk | Warm brown cotton | Inter |
| **Sand** | A single cream sheet | Recycled paper, the lightest | Inter |
| **Linen** | Nearly white, the calmest | Grey, with a fine weave | Source Serif |
| **Kraft** | Cream on brown wrapping paper | Black on brown cardboard | Source Sans |

## A view from the empty tab

![Empty tabs in the three styles, by day and by night. Cut paper: a moose and a calf, and Stockholm by the water. Painted: a summer meadow, and autumn in the fells. Small objects: coffee and a cinnamon bun, and chanterelles](docs/tabs.webp)

A moose in the fog, a summer meadow, coffee and a cinnamon bun. There are twelve scenes in three styles, and in dark mode night falls over each of them. They stay in empty tabs, never behind your notes, and you can turn them off. [See them all](DESIGN.md#pictures).

## The note you have open

![The same note in two looks. On the left a brush stroke behind its name in the file list and a brush line under its name in the tabs. On the right a sheet with a lifted corner, and tabs like a pile of paper. Light above, dark below](docs/pairs.webp)

It looks the same in the file list and in the tabs, so you always know where you are. **Watercolor wash** is a stroke of the brush. **Lifted corner** is a sheet with one end raised. The default is a plain slip of paper, and there is also a pen line and an outline.

## Slips of paper

![A note with properties, a callout and a table, in light and in dark](docs/blocks.webp)

Properties, callouts, tables, bases, code and backlinks lie on the page like slips of lighter paper.

## Buttons and fields

![A text box and a dropdown beside two buttons, and the same button pointed at, pressed and let go, in light and in dark](docs/controls.webp)

Buttons are stamped in ink. Point at one and more ink comes. Press it and the stamp goes down. Let go, and a little ink runs out and dries. Fields are cut into the page.

## Print and pen

![A quote, a divider and three tasks, in light and in dark](docs/details.webp)

Quotes are set as in a book, and a divider is a small sprig. A finished task gets a tick of the pen, and highlights have the soft, slanted ends of a marker. If you like things plainer, turn these off.

## Signs for your tasks

![Twenty tasks, each with its own sign in the box, ten in light and ten in dark](docs/signs.webp)

Not every task is open or done. Write `[/]` for half done, `[!]` for important or `[?]` for a question, and the pen draws it in the box. There are twenty signs, [all listed here](DESIGN.md#signs-for-tasks).

## Diagrams and PDFs

![A flowchart, a timeline and a pie chart, in light and in dark](docs/diagrams.webp)

Mermaid diagrams are drawn on the same paper as the note, in ink by day and chalk by night. This works in Obsidian 1.16 and newer.

A PDF can have your paper too. Open the menu of the PDF and turn on **Adapt to theme**.

## On phones and tablets

![Four phones: a note in light and in dark, and the menu of a note in light and in dark](docs/phone.webp)

The same papers, colours and fonts, by day and by night. Properties, callouts and tables are slips of paper there too, and so are the groups in a menu. Buttons are where Obsidian puts them, and big enough for a thumb.

You choose papers and accents under **Style Settings** there too. A few choices are for computers only, such as the pictures in empty tabs and the focus mode.

## Emojis to go with it

![A note with emojis in its name, headings, tasks and a callout, and in the file list, in light and in dark](docs/emojis.webp)

[Krumelur](https://community.obsidian.md/plugins/krumelur) is our own emoji set for Obsidian: an ink line and a soft wash of colour. The line follows your text, so it suits every paper. It is a separate plugin, which you find under **Settings → Community plugins**, and Vignette is just as happy without it.

## Small things

- A leaf or a feather in panels with nothing to show.
- Six accents: Amber, Clay, Moss, Blue, Plum and Graphite.
- Quiet folder colours, shared with callouts and canvas.
- A focus mode that fades everything but the note.
- Text that is easy to read, with a contrast of at least 4.5 to 1 in every variant.
- Fonts and pictures inside the theme, so it works offline.

## Install

In Obsidian, open **Settings → Appearance → Themes → Manage** and search for Vignette.

Or do it by hand: put `manifest.json` and `theme.css` from the [latest release](https://github.com/mistadikay/vignette-theme/releases/latest) in `.obsidian/themes/Vignette/` in your vault, and pick Vignette under **Themes**.

To choose papers, accents and pictures, add the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin and open **Settings → Style Settings → Vignette**. Without it you get Stack in amber.

## Why it looks like this

The reasons are on the [design page](DESIGN.md).

## Changing it

`theme.css` is built from `src/`, so make your changes there. Then run `npm run build` and `npm test`. After `npm ci`, `npm run lint` runs the CSS check that Obsidian uses for its theme directory.

To release, set a new version in `manifest.json`, describe it in [CHANGELOG.md](CHANGELOG.md) and push to `main`. GitHub does the rest.

## Thanks

Vignette grew from Obsidian's [sample theme](https://github.com/obsidianmd/obsidian-sample-theme), inspired by [Prism](https://github.com/damiankorcz/Prism-Theme) and [Jog](https://usejog.com/).

The theme is under the [MIT license](LICENSE). Its fonts, Source Serif, Source Sans, Inter and IBM Plex Mono, are under the [SIL Open Font License](src/fonts/LICENSES.txt).
