# How Vignette is designed

![Vignette: a small picture in a book, with edges that fade into the page](docs/vignettes.webp)

A vignette is a small picture in a book that has no frame. Its edges fade until only paper is left. That is the idea of the whole theme: something warm around your words, which never asks for attention.

Three questions settle most choices:

1. Would this be true of paper?
2. Does it help you read, or find your place?
3. If it only decorates, is it quiet, and can you turn it off?

## Layers

![The layers from bottom to top: the desk, the panels, the pile, the note, and blocks in the note](docs/anatomy.webp)

A screen full of thin lines feels like a form. Paper on a desk needs few of them, because you can see what lies on top. So depth comes from shade: the desk is darkest and the note is brightest. Your eye goes to the note first.

### Blocks in a note

![A note with properties, a callout and a table, in light and in dark](docs/blocks.webp)

Properties, callouts, tables, code, embedded notes and backlinks are slips of paper that lie on the page. A slip is a little lighter than the page. The difference is small on light paper, so a thin edge and a small shadow show where it ends.

If it has a title, a soft tone runs behind it. That tells you what the slip is, and where to click if it opens and closes. A callout has the same paper as the rest, and its colour is only in the words of the title and in the icon. Mixed into warm paper, green and blue turn grey. A slip inside another slip gets a thin line instead of a second shadow.

## Colour

![The four variants as small windows, light above and dark below](docs/variants.webp)

There is no pure white and no pure black. Light mode is cream paper and brown ink.

### Dark papers

![The four dark papers: warm brown cotton paper, lighter recycled paper, grey woven cloth, and black paper on brown cardboard](docs/papers.webp)

Dark mode is not the light theme with the lamp off. Each variant has a dark paper of its own, and you can tell them apart by how light they are and by their surface, not by a bright colour. Real dark paper has little colour in it, so these do too.

The surface is made of light fibres, because dark ones disappear on a dark page. It stays faint, and one setting turns it off.

### Contrast

The softness stops at the text. Main text has a contrast of at least 9 to 1 on the note, and even the faintest text stays above 4.5 to 1. A test checks this each time the theme is built.

### The accent

![The same small card in the six accents: Amber, Clay, Moss, Blue, Plum and Graphite](docs/accent.webp)

Amber is the default, because it is the paper's own colour, only deeper. The accent is a setting of its own, so any of the six goes with any paper.

The accent has one job: it marks what you can follow and where you are.

![A name at rest, pointed at, next in a menu, and open](docs/states.webp)

Pointing at something only darkens it. While you choose from a menu or the command palette, a soft tint of the accent shows what Enter will pick. It passes, so it stays light.

What is open stays, so it gets the stronger look described next. That goes for the open note, its tab and the open page in settings. One look means one thing, so you learn it once.

### The open note

The note you have open is the one thing you look for all day, so it gets a look of its own. The file list and the tabs always match, because it is one note. The list of pages in settings follows the same look.

![The same note in two looks. On the left a brush stroke behind its name in the file list and a brush line under its name in the tabs. On the right a sheet with a lifted corner, and tabs like a pile of paper. Light above, dark below](docs/pairs.webp)

**Watercolor wash** is paint. In the list a stroke starts strong, passes behind the name and runs dry. The tabs have no shape, only names, and the open one has a line of the same brush under it.

**Lifted corner** is paper. In the list it is a sheet with one end raised and a small shadow below it. The sheet is white where the list is tan. Where the list is as light as the page, and in dark mode, it takes the accent. The tabs are a pile tucked behind the page, with the open sheet on top. The pile falls away to both sides, so a glance tells you where you are, with four tabs or with forty. The open sheet keeps its width and stays in view.

The other three are quieter, and the paper slip is the default:

![The open note and its tab as a paper slip, with a pen line, and with an outline, each in light and dark](docs/open.webp)

## Typography

![The sizes from the title to heading 6 and text, and the four fonts with their roles](docs/type.webp)

### Sizes

One ratio sets the sizes. Text is 16 px, heading 3 is 1.2 times that, and heading 2, heading 1 and the title each grow by 1.2 again. This is called a [modular scale](https://alistapart.com/article/more-meaningful-typography): the sizes relate to each other the way notes do in music. That is why they are not round numbers. Change the text size in Obsidian, and every heading keeps its proportion.

The ratio is small on purpose. A note is mostly text, and a heading only has to be clearly different from it. Matthew Butterick goes even further, and advises [the smallest step you can see](https://practicaltypography.com/headings.html).

### The small headings

Between heading 3 and the text there is little room left. With size alone, headings 4 to 6 would be a pixel or two apart, and you could not tell which one you are looking at. So each has a style: heading 4 is italic, heading 5 is small spaced capitals, and heading 6 is a quiet sans serif.

Butterick would [stop at two or three levels](https://practicaltypography.com/headings.html), and avoid italics and capitals in headings. For most notes the first three levels are enough. Obsidian has six, and this is for notes that need them.

### Length of a line

An average line has between 80 and 90 characters, depending on the font. At the end of each line your eye travels back to find the next one, and the longer the way, the easier it is to land on the wrong line. Butterick advises [an average of 45 to 90 characters](https://practicaltypography.com/line-length.html). Vignette uses the top of that range, so you scroll less.

The page is 650 px wide in every variant. Letters are not equally wide in every font, and this is the width where the narrowest of the three, Source Sans, stays under 90. You can set your own in the settings.

### Space between lines

The space from one line of text to the next is 1.6 times the text size. The web accessibility guidelines ask for [at least 1.5](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation), because that makes the next line easier to find. Books are often set tighter, but [a font that looks large for its size needs more room](https://practicaltypography.com/line-spacing.html), and Inter is one of those.

### Line breaks in headings

A long heading breaks into lines of [about the same length](https://developer.chrome.com/docs/css-ui/css-text-wrap-balance). Otherwise one word can end up alone on the last line, and the heading no longer reads as one piece.

### Fonts

Each font has a clear role.

- **Source Serif** sets the headings. It gives the page the voice of a book.
- **Source Sans** sets buttons, menus, file names and the two smallest headings. Source Serif was [drawn as its counterpart](https://blog.typekit.com/2014/05/20/source-serif-pro/), with matching proportions, so the two look related.
- **Inter** sets the text in Stack and Sand. Its small letters are [tall, which keeps them legible](https://rsms.me/inter/) on a screen. Linen uses Source Serif for text and Kraft uses Source Sans, and you can pick another in the settings.
- **IBM Plex Mono** sets code, and nothing else.

At the same size, the small letters of the Source fonts are about a tenth lower than those of Inter. So both are [scaled up](https://developer.mozilla.org/docs/Web/CSS/@font-face/size-adjust) by 9%. Changing paper changes the voice, not the size.

## Space and corners

![32 px above a heading and 8 px below it, and the three corner sizes](docs/rhythm.webp)

A heading belongs to the text after it, so it gets four times as much space above as below. Things that are close together [read as one group](https://www.nngroup.com/articles/gestalt-proximity/), and the space does that work without a line. All spacing sits on a grid of 4 px.

There are three corner sizes. Paper that lies on the page is cut almost square, at 4 px. What you press or fill in is rounder, at 8 px, and panels and windows are the roundest, at 12 px.

## Buttons and fields

![A text box and a dropdown beside two buttons, and the same button pointed at, pressed and let go, in light and in dark](docs/controls.webp)

A button is an ink stamp. It is printed on the page, so it has no shadow and no paper of its own: only an outline and words in the accent. That keeps it apart from the things that are paper, such as an open tab, and from the fields.

The main button is a stamp in solid ink, softened so that dark text is easy to read on it. Deleting is red.

A flat button still has to feel like something you can press, and [it should show that it heard you](https://www.nngroup.com/articles/button-states-communicate-interaction/). Here the ink does that:

- **Point at it** and more ink comes. The outline and the fill get stronger.
- **Press it** and the stamp goes down in a twentieth of a second. Anything [faster than a tenth](https://www.nngroup.com/articles/powers-of-10-time-scales-in-ux/) feels like your own hand did it.
- **Let go** and it springs back, while a ring of ink runs out around it and dries. This part is slower, about half a second, because nobody is waiting for it.

Switches and tick boxes go down the same way, and the knob of a slider gets a ring of ink. If you asked your computer for less motion, buttons and tick boxes stay where they are.

A field is cut into the page, with a shadow inside its edge and an outline around the place to fill in. The outline has [a contrast of at least 3 to 1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) with its paper, so it is easy to find. Fields and buttons have the same height and the same corners, so a row of them stands on one line.

## One layout

The variants differ in paper, colour and text font. Everything else, such as sizes, spacing, the width of the page and the place of every button, is the same in all four, in light and in dark. You can switch in the evening and nothing moves.

## Print and pen

![A quote, a divider and three tasks, in light and in dark](docs/details.webp)

A few marks in a note borrow from print instead of from software. A quote is set like an excerpt in a book, with the quotation mark in the margin and no line beside it. A divider is a small sprig between two strokes. A finished task is ticked with a pen, and the stroke runs past the corner of the box, as it does on paper.

A highlight has room around the words, and ends that are slanted and a little uneven, as if a pen had been put down and lifted. Bold words and links inside it do not break it.

The Code Block Customizer plugin can mark the line you are writing on. In Vignette that is a warm band, like lamplight on the page. It is strongest where the line begins and fades out to the sides, so it has no box around it. The words never move when it follows you to another line.

These marks only appear when a note uses them, so an ordinary page stays plain. A quote inside a callout, a list or another quote keeps the small line, because there it has to stay out of the way. You can turn the marks and the marker ends off.

## Pictures

An empty tab is the one place in Obsidian with nothing to read. That makes it the right place for a picture, and the only one. No picture ever sits behind a note.

The scenes are Swedish, but not the postcard kind, and there are no flags. There are twelve, in three styles. Each one has a day for light mode and a night for dark mode. The night is not a darker copy: windows light up, the moon rises, and cranes that danced by day fly past it.

### Cut paper

![Four scenes in cut paper, by day and by night: a moose and a calf in the fog, a village in the snow, Stockholm by the water, and cranes by a lake](docs/art-paper.webp)

Layers of paper with small shadows between them. This is the default, because it is made of the same stuff as the theme.

### Painted

![Four painted scenes, by day and by night: a lighthouse in the archipelago, a path through birches, autumn in the fells, and a summer meadow](docs/art-painted.webp)

Soft pastel strokes, blurred by distance.

### Small objects

![Four small objects, by day and by night: coffee and a cinnamon bun, chanterelles, cloudberries in a wooden cup, and wild flowers](docs/art-objects.webp)

One quiet thing in the corner, on a hint of a table or a forest floor that fades out to nothing. That fade is also where the name comes from.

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
- Aurora Harley, Nielsen Norman Group, [Proximity Principle in Visual Design](https://www.nngroup.com/articles/gestalt-proximity/). Why space ties a heading to its text.
- Adobe, [Introducing Source Serif](https://blog.typekit.com/2014/05/20/source-serif-pro/). How it was matched to Source Sans.
- Rasmus Andersson, [Inter](https://rsms.me/inter/). A typeface with small letters made for legibility.
- MDN, [size-adjust](https://developer.mozilla.org/docs/Web/CSS/@font-face/size-adjust). Making fonts match at the same size.
