# Vignette

A warm, paper-like theme for Obsidian. Your note is a sheet of paper on a grainy desk, and an empty tab has a small Swedish landscape at the bottom of the page.

![A note in light mode, and an empty tab with a winter village at night](docs/hero.webp)

## Four papers

Every variant has a light and a dark side, and you choose the two separately.

![The four variants from top to bottom, Stack, Sand, Linen and Kraft, each in light and dark](docs/gallery.webp)

| Variant | Light | Dark | Text font |
|---|---|---|---|
| **Stack** (default) | A pile of sheets on a sand-coloured desk | Warm brown cotton paper | Inter |
| **Sand** | One cream sheet, cream panels | Recycled paper, the lightest | Inter |
| **Linen** | Near-white, the calmest of the four | Grey, with a fine weave | Source Serif |
| **Kraft** | Cream sheets on brown wrapping paper | Black paper on brown cardboard | Source Sans |

## A view from the empty tab

![Empty tabs in the three styles, by day and by night. Cut paper: a moose and a calf, and Stockholm by the water. Painted: a summer meadow, and autumn in the fells. Small objects: coffee and a cinnamon bun, and chanterelles](docs/tabs.webp)

There are three styles of picture: **Cut paper** (default), **Painted** and **Small objects**. Each has four scenes, by day for light mode and by night for dark mode. The picture never sits behind your notes. It steps aside when the pane is small, and you can turn it off. The design page shows [all 24](DESIGN.md#pictures).

## The note you have open

![The same note in two looks. On the left a brush stroke behind its name in the file list and a brush line under its name in the tabs. On the right a sheet with a lifted corner, and tabs like a pile of paper. Light above, dark below](docs/pairs.webp)

The note you are in should be easy to find, in the file list and in the tabs. In Vignette the two always match, and the open page in settings follows the same look.

- **Watercolor wash** puts a brush stroke behind the name in the list. The tabs lose their shape, and the open one is a bold name over a line of the same brush.
- **Lifted corner** makes the row a sheet of paper with one end raised. The tabs become a pile of sheets behind the page, with the open one on top.

The default is quieter: a slip of paper in both places. There is also a pen line and an outline.

## Slips of paper

![A note with properties, a callout and a table, in light and in dark](docs/blocks.webp)

Properties, callouts, tables, code and backlinks are slips of slightly lighter paper on the page. They have a thin edge and a small shadow, and a title gets a soft tone behind it.

## Buttons and fields

![A text box and a dropdown beside two buttons, and the same button pointed at, pressed and let go, in light and in dark](docs/controls.webp)

A button is an ink stamp: an outline and words in ink, and the main one is solid ink. It lies flat on the page, but it answers. Point at it and more ink comes, press it and the stamp goes down, let go and a little ink runs out around it and dries. The small controls do the same: plus and minus, filters, switches and sliders. A field is cut into the page. All of it takes your accent colour.

## Print and pen

![A quote, a divider and three tasks, in light and in dark](docs/details.webp)

A quote is set like an excerpt in a book, a divider is a sprig between two strokes, and a finished task gets a pen tick that runs past the box. Highlights have the soft, slanted ends of a marker. You can turn off the marks and the marker ends.

## Emojis to go with it

![A note with emojis in its name, headings, tasks and a callout, and in the file list, in light and in dark](docs/emojis.webp)

We recommend [Krumelur](https://community.obsidian.md/plugins/krumelur), our own emoji set for Obsidian. Each emoji is an ink line with a soft wash of colour. The line takes the colour of the text, so it fits every paper, light and dark. Krumelur is a separate plugin: search for it under **Settings → Community plugins**. Vignette works just as well without it. Emojis it does not have yet look the way they do on your device.

## Small things

- **Empty panels** show a small leaf or a feather.
- **Six accent colours:** Amber, Clay, Moss, Blue, Plum and Graphite.
- **Folder colours** are quiet, and shared with callouts and canvas.
- **Focus mode** dims everything but the note. You can give it a hotkey.
- **Readable everywhere:** text has a contrast of at least 4.5 to 1 in every variant.
- **Works offline:** fonts and pictures are part of the theme.

## Install

In Obsidian, open **Settings → Appearance → Themes → Manage** and search for Vignette.

If it is not listed there yet, download `manifest.json` and `theme.css` from the [latest release](https://github.com/mistadikay/vignette-theme/releases/latest). Put both in `.obsidian/themes/Vignette/` in your vault, then pick Vignette in the same place.

To choose a variant, accent, picture or look for the open note, also install the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin and open **Settings → Style Settings → Vignette**. Without it you get Stack in amber.

On phones and tablets Vignette changes colours and fonts, and leaves the layout alone.

## Why it looks like this

The [design page](DESIGN.md) shows the thinking: the layers, the colours, the type, the marks and the pictures.

## Changing it

`theme.css` is built from the files in `src/`. Change those, then run `npm run build` and `npm test`. After `npm ci`, `npm run lint` runs the CSS check that Obsidian uses for its theme directory.

To release, put a new version in `manifest.json`, add its notes to [CHANGELOG.md](CHANGELOG.md) and push to `main`. GitHub checks the theme and makes the release.

## Thanks

Vignette starts from Obsidian's [sample theme](https://github.com/obsidianmd/obsidian-sample-theme). [Prism](https://github.com/damiankorcz/Prism-Theme) and [Jog](https://usejog.com/) were the inspiration. The fonts are Source Serif, Source Sans, Inter and IBM Plex Mono, under the SIL Open Font License (see [the font licenses](src/fonts/LICENSES.txt)).

The theme itself is under the [MIT license](LICENSE).
