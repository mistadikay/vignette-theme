# How Vignette is designed

![Vignette: a small picture in a book, with edges that fade into the page](docs/vignettes.webp)

A vignette is a small picture in a book that has no frame. Its edges fade until only paper is left. That is the idea of the whole theme: something warm around your words, which never asks for attention.

Three questions settled most choices:

1. Would this be true of paper?
2. Does it help you read, or find your place?
3. If it only decorates, is it quiet, and can you turn it off?

## Layers

![The layers from bottom to top: the desk, the panels, the pile, the note, and blocks in the note](docs/anatomy.webp)

A screen full of thin lines feels like a form. Paper on a desk needs few of them, because you can see what lies on top. So depth comes from shade: the desk is darkest and the note is brightest. Your eye goes to the note first.

Lines are kept for things that belong together or can be opened, such as properties, backlinks and settings. Those get a thin frame and a tinted header, always the same one.

## Colour

![The four variants as small windows, light above and dark below](docs/variants.webp)

There is no pure white and no pure black. Light mode is cream paper and brown ink. Dark mode is the same desk in the evening, so it is brown too, and not blue or grey.

The softness stops at the text. Main text has a contrast of at least 12 to 1 on the note, and even the faintest text stays above 4.5 to 1. A test checks this each time the theme is built.

### One accent, and why it is amber

![The same card with a green, a pink and an amber accent](docs/accent.webp)

At first each variant had its own accent. Green and pink both looked fine as swatches, and out of place in a real note. Amber works because it is the paper's own colour, only deeper. It became the default everywhere, and the accent became a setting of its own, so that you can disagree.

The accent has one job: it marks what you can follow and where you are.

![A file name at rest, pointed at, and selected](docs/states.webp)

Pointing at something only darkens it. Selecting it adds a soft tint of the accent, without an outline. This is the same in settings, menus and the command palette, so you learn it once.

The note you have open is the one thing you look for all day, so it gets a look of its own.

### The open note

The rule here is that the file list and the tabs say the same thing. They are far apart on the screen, and it is one note.

![The same note in two looks. On the left a brush stroke behind its name in the file list and a brushed title in the tabs. On the right a sheet with a lifted corner, and tabs like a pile of paper. Light above, dark below](docs/pairs.webp)

The two boldest looks are pairs, each with one material. The first is paint. A stroke of watercolor starts strong, passes behind the name and runs dry. In the tabs a wash over an ordinary tab had no idea of its own, so the tab went away: there are only names, and the open one is a heading with a line of the same brush.

The second is paper. One end of the sheet is lifted, with a small shadow below it. The tabs are the rest of the pile, tucked behind the page. The open sheet is on top and is one piece with the page. From there the pile falls away to both sides, so a glance tells you where you are, with four tabs or with forty. The open sheet keeps its width and stays in view, and the others get narrow first.

The other three are quieter, and one of them is the default:

![The open note and its tab as a paper slip, with a pen line, and with an outline, each in light and dark](docs/open.webp)

## Typography

![The sizes from title to text, and the four fonts with their roles](docs/type.webp)

Each font has one role. A serif for headings gives the page the voice of a book. A sans serif for buttons and menus keeps the app in the background. Code has its own font.

The sizes follow one rule. Heading 3 is 1.2 times the text, and heading 2, heading 1 and the title each grow by 1.2 again. That is enough to see the difference without any heading shouting. The smaller headings use half steps.

The Source fonts are drawn a little smaller than Inter, so they are scaled up by 9%. Changing variant changes the voice, not the size.

## Space and corners

![32 px above a heading and 8 px below it, and the three corner sizes](docs/rhythm.webp)

A heading belongs to the text after it, so it gets four times as much space above as below. All spacing sits on a grid of 4 px.

There are three corner sizes, and the bigger the thing, the rounder the corner. When a small box sits in a large one, the curves then look related.

## Buttons and fields

![Two outlined fields beside two flat buttons, in light and in dark](docs/controls.webp)

At first a dropdown and a button were both light paper with an outline, and only a small arrow told them apart. Now each has its own look. A field is light with an outline, like a line on a form. A button is a flat patch of colour without one.

All buttons are one family: same corners, same height, same weight of letter. Only the fill changes. The main action gets the accent, the others get darker paper, and deleting gets red.

## Highlights

![Three versions of a highlight: tight, with room, and like a marker](docs/marks.webp)

Highlights changed the most. A tight box was tidier on paper and worse to read, so the room around the words came back. The last step was the ends: slanted and a little uneven, as if a pen had been put down and lifted. Bold words and links inside a highlight do not break it.

## Small marks

![A quote, a divider and three tasks, in light and in dark](docs/details.webp)

A few marks in a note borrow from print instead of from software. A quote is set like an excerpt in a book, with the quotation mark in the margin and no line beside it. A divider is a small sprig between two strokes. A finished task is ticked with a pen, and the stroke runs past the corner of the box, as it does on paper.

They only appear when a note uses them, so an ordinary page stays plain. A quote inside a callout, a list or another quote keeps the small line, because there it has to stay out of the way. One setting turns all three off.

## Pictures

An empty tab is the one place in Obsidian with nothing to read. That makes it the right place for a picture, and the only one. No picture ever sits behind a note.

![The three styles of picture by day and by night](docs/styles.webp)

The scenes are Swedish, but not the postcard kind. There is a moose in the fog, a lighthouse across the water, cloudberries in a wooden cup, and coffee with a cinnamon bun. There are no flags.

Each scene has a day and a night. The night version is not a darker copy: windows light up, the moon rises, and cranes that danced by day fly past it.

### Making objects belong to the page

![Coffee and a bun: first flat and floating, then in soft strokes on a background that fades out](docs/dissolve.webp)

The first small objects were clean and flat, and they looked like stickers. Two changes fixed it. Soft pastel strokes gave them the same grain as the paper. A hint of a table and a wall, fading out to nothing, gave them somewhere to stand. That fade is also where the name comes from.

### Empty panels

![A small leaf and a feather in panels with nothing to show](docs/panels.webp)

A panel with nothing in it can look broken. A leaf or a feather says that it is simply empty.

## Tried and dropped

- **A different accent for each variant.** Four personalities, and no family.
- **Raised and tinted buttons.** A shadow under every button, or a pale amber fill. Flat paper was calmer.
- **Tight highlights.** Neater, and harder to read.
- **Flat objects.** Stickers on a page.
- **Bookmarks, index cards and folded corners on tabs.** Hard angles beside round panels looked pasted on, and the fold got in the way of the close button.
- **The same scenes in every style.** Cut paper likes clear shapes and layers, so it got scenes of its own.
- **Dozens of settings.** Each one is a decision handed to you. The ones that stayed change something you can see.
