# How Vignette is designed

![Vignette: a small picture in a book, with edges that fade into the page](docs/vignettes.webp)

A vignette is a small picture in a book, without a frame. Its edges fade until only paper is left. The theme tries to be the same: something warm around your words that never asks for attention.

Three questions settle most choices:

1. Would this be true of paper?
2. Does it help you read, or find your place?
3. If it only decorates, is it quiet, and can you turn it off?

## Layers

![The layers from bottom to top: the desk, the panels, the pile, the note, and blocks in the note](docs/anatomy.webp)

A screen full of lines feels like a form. Paper needs few of them, because you can see what lies on top. So depth comes from shade. In most of the variants the desk is darkest and the note is brightest, and your eye goes there first.

### Blocks in a note

![A note with properties, a callout and a table, in light and in dark](docs/blocks.webp)

Properties, callouts, tables, bases, code, embedded notes and backlinks are slips of paper, a little lighter than the page. On light paper the difference is small, so a thin edge and a small shadow show where a slip ends.

A title has a soft tone behind it, which also shows where to click if the slip opens and closes. Callouts keep their colour in the title and the icon, because green and blue turn grey when you mix them into warm paper. Titles, icons and text start in the same columns in every slip, so your eye finds the beginning of a line without looking for it. A slip inside a slip gets a thin line instead of a second shadow.

## Colour

![The four variants as small windows, light above and dark below](docs/variants.webp)

Nothing is pure white or pure black. Light mode is cream paper and brown ink.

### Dark papers

![The four dark papers: warm brown cotton paper, lighter recycled paper, grey woven cloth, and black paper on brown cardboard](docs/papers.webp)

Dark mode has papers of its own. Real dark paper has little colour in it, so you tell these apart by how light they are and by their surface.

The surface is made of faint light fibres, because dark ones would disappear. One setting turns it off.

### Contrast

The softness stops at the text. Main text has a contrast of at least 9 to 1 on the note, and even the faintest stays above 4.5 to 1, which a test checks for every variant.

### The accent

![The same small card in the six accents: Amber, Clay, Moss, Blue, Plum and Graphite](docs/accent.webp)

Amber is the default. It is the colour of the paper, only deeper. Any of the six goes with any paper.

The accent marks what you can follow and where you are.

![A name at rest, pointed at, next in a menu, and open](docs/states.webp)

Point at something, and it only darkens. In a menu or the command palette, a soft tint shows what Enter will pick. What is open gets a stronger look, and it is the same for a note, its tab and a page in settings. You learn it once.

### The open note

The open note is what you look for all day, so it has a look of its own, the same in the file list and in the tabs.

![The same note in two looks. On the left a brush stroke behind its name in the file list and a brush line under its name in the tabs. On the right a sheet with a lifted corner, and tabs like a pile of paper. Light above, dark below](docs/pairs.webp)

**Watercolor wash** is paint. In the list, a stroke starts strong, passes behind the name and runs dry. The tabs are only names, and the same brush underlines the open one.

**Lifted corner** is paper. In the list, it is a sheet with one end raised, white where the list is tan. Where the list is as light as the page, and in dark mode, it takes the accent. The tabs are a pile tucked behind the page, with the open sheet on top. It keeps its width and stays in view, whether you have four tabs or forty.

The other three are quieter. The paper slip is the default.

![The open note and its tab as a paper slip, with a pen line, and with an outline, each in light and dark](docs/open.webp)

## Typography

![The sizes from the title to heading 6 and text, and the four fonts with their roles](docs/type.webp)

### Sizes

Text is 16 px, and heading 3 is 1.2 times that. Heading 2, heading 1 and the title each grow by 1.2 again. With one ratio, the sizes relate to each other the way notes do in music. This is called a [modular scale](https://alistapart.com/article/more-meaningful-typography). Change the text size in Obsidian, and the headings follow.

The ratio is small on purpose. A note is mostly text, and a heading only has to be clearly different from it. Matthew Butterick goes further, and advises [the smallest step you can see](https://practicaltypography.com/headings.html).

### The small headings

Below heading 3 there is little room left for size, so the rest differ in style. Heading 4 is italic, heading 5 is small spaced capitals, and heading 6 is a quiet sans serif.

Butterick would [stop at two or three levels](https://practicaltypography.com/headings.html), without italics or capitals. For most notes that is enough. Obsidian has six, and these are for the notes that need them.

### Length of a line

The longer a line, the easier it is to lose your place on the way back to the next one. Butterick advises [an average of 45 to 90 characters](https://practicaltypography.com/line-length.html). Vignette has 80 to 90, near the top of that range, so you scroll less.

The page is 650 px wide in every variant. At that width even the narrowest font, Source Sans, stays under 90. You can set a width of your own.

### Space between lines

From one line to the next is 1.6 times the text size. The web accessibility guidelines ask for [at least 1.5](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation), which makes the next line easier to find. Books are often set tighter, but [a font that looks large for its size needs more room](https://practicaltypography.com/line-spacing.html), and Inter is one of those.

### Line breaks in headings

A long heading breaks into lines of [about the same length](https://developer.chrome.com/docs/css-ui/css-text-wrap-balance). Otherwise one word can end up alone on the last line.

### Fonts

- **Source Serif** sets the headings, in the voice of a book.
- **Source Sans** sets buttons, menus, file names and the two smallest headings. Source Serif was [drawn as its counterpart](https://blog.typekit.com/2014/05/20/source-serif-pro/), so the two look related.
- **Inter** sets the text in Stack and Sand. Its small letters are [tall, which keeps them legible](https://rsms.me/inter/) on a screen.
- **IBM Plex Mono** sets code.

Linen sets its text in Source Serif and Kraft in Source Sans, and you can pick another in the settings. The small letters of both are about a tenth lower than Inter's, so they are [scaled up](https://developer.mozilla.org/docs/Web/CSS/@font-face/size-adjust) by 9%. A new paper changes the voice and keeps the size.

## Space and corners

![32 px above a heading and 8 px below it, and the three corner sizes](docs/rhythm.webp)

A heading belongs to the text after it, so it has 32 px above and 8 px below. Things that are close together [read as one group](https://www.nngroup.com/articles/gestalt-proximity/), and no line has to say so. All spacing sits on a grid of 4 px.

Paper on the page is cut almost square, with corners of 4 px. What you press or fill in has 8 px, and panels and windows have 12 px.

## Buttons and fields

![A text box and a dropdown beside two buttons, and the same button pointed at, pressed and let go, in light and in dark](docs/controls.webp)

A button is an ink stamp: an outline and words in the accent, printed flat on the page. That keeps it apart from things that are paper, such as an open tab. The main button is solid ink, softened so that dark text is easy to read on it. Deleting is red.

A flat button should still [show that it heard you](https://www.nngroup.com/articles/button-states-communicate-interaction/), and here the ink does that:

- **Point at it** and more ink comes.
- **Press it** and the stamp goes down in a twentieth of a second. Anything [faster than a tenth](https://www.nngroup.com/articles/powers-of-10-time-scales-in-ux/) feels like your own hand did it.
- **Let go** and a ring of ink runs out and dries. That takes about half a second, because nobody is waiting for it.

Switches and tick boxes go down the same way, and the knob of a slider gets a ring of ink. If you asked your computer for less motion, buttons and tick boxes stay still.

A field is cut into the page, with a shadow inside its edge. Its outline has [a contrast of at least 3 to 1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) with the paper, so it is easy to find. Fields and buttons share one height and the same corners, so a row of them lines up.

## One layout

The variants differ in paper, colour, text font and picture. Sizes, spacing and the place of every button are the same, so you can switch in the evening and nothing moves.

## Phones and tablets

![Four phones: a note, an empty tab with a winter village at night, the open tabs, and the settings](docs/phone.webp)

A phone has room for one sheet, so the note fills the screen. You see the desk when you look at all your open tabs: they lie on it side by side.

What lies on the note is the same as on a computer. A slip keeps its small, almost square corners, because it is still paper. The buttons, menus and fields keep Obsidian's round corners, because they belong to the phone and should feel like the rest of it.

- **Reach:** Obsidian puts the buttons near your thumb, so the theme does not move them. Where icons sit side by side in a note, each has at least [24 by 24 pixels](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum).
- **Menus and settings** come up from below as a darker sheet with slips on it. Each group is one slip, so you can see where it ends. The side panels are the same darker sheet, so you always see what is the note and what is not.
- **Empty tabs** have the same pictures as on a computer. They stand just above the row of buttons and fade out before it. On a phone held sideways there is no room, so there the buttons win.
- **Width:** a row of buttons that is too long goes on to the next line, so settings never run off the screen, also in languages with long words.
- **No pointing:** a finger cannot hover, so nothing important waits for it.

## Print and pen

![A quote, a divider and three tasks, in light and in dark](docs/details.webp)

A few marks come from print. A quote has its quotation mark in the margin and no line beside it. A divider is a small sprig between two strokes. A finished task is ticked with a pen, and the stroke runs past the corner of the box, as it does on paper.

A highlight has room around the words and slanted, slightly uneven ends, as if a pen had been put down and lifted. Bold words and links inside do not break it.

With the Code Block Customizer plugin, the line you are writing on gets a warm band, like lamplight on the page. It fades out to the sides, and the words never move when it follows you.

Inside a callout, a list or another quote, a quote keeps the small line, to stay out of the way. You can turn the marks and the marker ends off.

## Signs for tasks

![Twenty tasks, each with its own sign in the box, ten in light and ten in dark](docs/signs.webp)

Many people write another character than `x` in a tick box, and several themes and plugins share the same list. So these are the characters you may already use:

| | | | |
|---|---|---|---|
| `[/]` | Half done | `[b]` | Bookmark |
| `[-]` | Cancelled | `[I]` | Idea |
| `[>]` | Moved | `[S]` | Savings |
| `[<]` | Scheduled | `[p]` | For |
| `[!]` | Important | `[c]` | Against |
| `[?]` | Question | `[f]` | Fire |
| `[i]` | Information | `[k]` | Key |
| `["]` | Quote | `[w]` | Won |
| `[*]` | Star | `[u]` | Up |
| `[l]` | Place | `[d]` | Down |

Any other character is a dot, so it never looks finished. Only a finished or cancelled task is struck through.

The signs stay inside the box, drawn with the same pen as the tick. The edge of the list stays straight, and you can still see that it is something to tick. Colour helps, but every sign has its own shape, so [colour is never the only clue](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color).

## Diagrams

![A flowchart, a timeline and a pie chart, in light and in dark](docs/diagrams.webp)

A box in a diagram is a small slip of paper, and its lines are ink. By day the colours are thin washes with dark words on them. By night they are chalk, which covers the paper, and the words on them are dark there too.

At night a box is further from the page than other slips are. A block of text is large, so a hint of lighter paper is enough. A small box needs an edge, and its edge has a contrast of [at least 3 to 1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) with the page. Words on every colour have at least 4.5 to 1.

This needs Obsidian 1.16 or newer. Older versions keep their own colours.

## PDFs

![The first page of a PDF about birds at a feeder, in light and in dark](docs/pdf.webp)

With **Adapt to theme** in the menu of a PDF, its page becomes your paper. By day it is printed on it, so white turns to cream and colours get a little warmer. By night Obsidian turns black and white around, and links are made lighter so you can read them.

A scanned page is a photo, so it stays white at night. Turn the setting off for a PDF that looks better as it was made.

## Pictures

An empty tab is the one place in Obsidian with nothing to read, so that is where the pictures are. None of them ever sits behind a note.

The scenes are Swedish, but not the postcard kind, and there are no flags. There are twelve, in three styles, each with a day and a night. At night windows light up, the moon rises, and the cranes that danced by day fly past it.

### Cut paper

![Four scenes in cut paper, by day and by night: a moose and a calf in the fog, a village in the snow, Stockholm by the water, and cranes by a lake](docs/art-paper.webp)

Layers of paper with small shadows between them. This is the default, because it is made of the same stuff as the theme.

### Painted

![Four painted scenes, by day and by night: a lighthouse in the archipelago, a path through birches, autumn in the fells, and a summer meadow](docs/art-painted.webp)

Soft pastel strokes, blurred by distance.

### Small objects

![Four small objects, by day and by night: coffee and a cinnamon bun, chanterelles, cloudberries in a wooden cup, and wild flowers](docs/art-objects.webp)

One quiet thing in the corner, on a hint of a table or a forest floor that fades out to nothing. The theme has its name from that fade.

### Empty panels

![A small leaf and a feather in panels with nothing to show](docs/panels.webp)

A panel with nothing in it can look broken. A leaf or a feather says that it is simply empty.

## References

- Tim Brown, [More Meaningful Typography](https://alistapart.com/article/more-meaningful-typography). Sizes from one ratio, with the text size as the start.
- Matthew Butterick, *Practical Typography*: [Headings](https://practicaltypography.com/headings.html), [Line length](https://practicaltypography.com/line-length.html) and [Line spacing](https://practicaltypography.com/line-spacing.html).
- W3C, [Understanding WCAG 2.2: Visual Presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation). Line spacing that more people can read.
- Chrome for Developers, [CSS text-wrap: balance](https://developer.chrome.com/docs/css-ui/css-text-wrap-balance). Even lines in headings.
- Kelley Gordon, Nielsen Norman Group, [Button States](https://www.nngroup.com/articles/button-states-communicate-interaction/). What a button should show when you point at it and press it.
- Jakob Nielsen, Nielsen Norman Group, [Powers of 10: Time Scales in User Experience](https://www.nngroup.com/articles/powers-of-10-time-scales-in-ux/). Why a press is answered within a tenth of a second.
- W3C, [Understanding WCAG 2.2: Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast). Fields that more people can find.
- W3C, [Understanding WCAG 2.2: Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum). Icons that a finger can hit.
- Aurora Harley, Nielsen Norman Group, [Proximity Principle in Visual Design](https://www.nngroup.com/articles/gestalt-proximity/). Why space ties a heading to its text.
- Adobe, [Introducing Source Serif](https://blog.typekit.com/2014/05/20/source-serif-pro/). How it was matched to Source Sans.
- Rasmus Andersson, [Inter](https://rsms.me/inter/). A typeface with small letters made for legibility.
- MDN, [size-adjust](https://developer.mozilla.org/docs/Web/CSS/@font-face/size-adjust). Making fonts match at the same size.
