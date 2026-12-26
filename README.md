# Vignette

A warm, paper-like theme for Obsidian. Your note is a sheet of paper on a grainy desk, and an empty tab has a small Swedish landscape at the bottom of the page.

![A note in light mode, and an empty tab with a winter village at night](docs/hero.webp)

## Four papers

Every variant has a light and a dark side, and you choose the two separately.

![The four variants from top to bottom, Stack, Sand, Linen and Kraft, each in light and dark](docs/gallery.webp)

| Variant | The paper | Text font |
|---|---|---|
| **Stack** (default) | A pile of sheets on a sand-coloured desk | Inter |
| **Sand** | One cream sheet, cream panels | Inter |
| **Linen** | Near-white, the calmest of the four | Source Serif |
| **Kraft** | Cream sheets on brown wrapping paper | Source Sans |

## A view from the empty tab

![Four empty tabs: a moose in the forest, a village in snow, Stockholm at night, cranes by a lake](docs/tabs.webp)

There are three styles of picture, each with four scenes, by day for light mode and by night for dark mode. The picture never sits behind your notes. It steps aside when the pane is small, and you can turn it off.

## Small things

- **The open note** looks like a slip of paper in the file list and in its tab. You can have a pen line or a birch leaf instead.
- **Highlights** have the soft, slanted ends of a marker pen.
- **Quotes, dividers and finished tasks** look like print and pen: an excerpt from a book, a sprig between two strokes, a tick.
- **Empty panels** show a birch leaf or a feather.
- **Six accent colours:** Amber, Clay, Moss, Blue, Plum and Graphite.
- **Folder colours** are quiet, and shared with callouts and canvas.
- **Focus mode** dims everything but the note. You can give it a hotkey.
- **Readable everywhere:** text has a contrast of at least 4.5 to 1 in every variant.
- **Works offline:** fonts and pictures are part of the theme.

## Install

In Obsidian, open **Settings → Appearance → Themes → Manage** and search for Vignette.

If it is not listed there yet, download `manifest.json` and `theme.css` from the [latest release](https://github.com/mistadikay/vignette-theme/releases/latest). Put both in `.obsidian/themes/Vignette/` in your vault, then pick Vignette in the same place.

To choose a variant, accent or picture, also install the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin and open **Settings → Style Settings → Vignette**. Without it you get Stack in amber.

On phones and tablets Vignette changes colours and fonts, and leaves the layout alone.

## Why it looks like this

The [design page](DESIGN.md) shows the thinking: the layers, the colours, the type, the pictures, and what we tried and dropped.

## Changing it

`theme.css` is built from the files in `src/`. Change those, then run `node build.mjs` and `node --test test.mjs`.

## Thanks

Vignette starts from Obsidian's [sample theme](https://github.com/obsidianmd/obsidian-sample-theme). [Prism](https://github.com/damiankorcz/Prism-Theme) and [Jog](https://usejog.com/) were the inspiration. The fonts are Source Serif, Source Sans, Inter and IBM Plex Mono, under the SIL Open Font License (see [the font licenses](src/fonts/LICENSES.txt)).

The theme itself is under the [MIT license](LICENSE).
