# Design language of the wedding page

Drawn from two printed pieces, the save the date and the wedding invite. They are the source of the style, not a layout to copy: the page has its own structure and its own words, and this file says how it should look and why.

It covers the default look. The terminal look (`?theme=hacker`) has its own rules and is not affected.

The terminal look's pictures are drawn by `assets/ascii/scroll-art.js` from the small grey photos in `assets/ascii/photos/`. They stay completely still until the page scrolls, and then change by as much as the page moved. Don't give them a timer.

## Intent

**A loud hand on a quiet page.** The pieces are nearly empty: white paper, one or two pictures, a few lines of tall capitals. Then someone writes across them in red marker. The feeling comes from that contrast, formal and a little unruly at once, which also suits the way this page talks.

Four ideas carry it:

1. **Space does the organizing.** No boxes, lines, cards or tints. If two things need separating, move them apart.
2. **Two voices.** The script says how it feels. The capitals say what a guest needs to know.
3. **The script breaks the edge.** Where there is a picture, the script crosses it. That overlap is the signature. Where there is none, the script stands alone on open paper.
4. **Pictures are objects.** Square corners, no frame, no shadow, set down on the paper with words hung from their edges.

## Color

| Name | Value | Use |
|---|---|---|
| Paper | `#FFFFFF` | the ground, everywhere |
| Ink | `#000000` | all capitals and all reading text |
| Marker | `#BF1E2D` | the script. Otherwise only the star on the map, the easter egg, hover and focus |

There are no greys. Less important text is smaller, not paler. The red is read from the artwork.

## Type

| Voice | Font on the page | In the artwork | Use |
|---|---|---|---|
| Script | Signature December, as outlines | the same | one phrase per view |
| Large capitals | Camiro, as outlines | the same | names, headings, details |
| Small capitals | Camiro, as outlines | the same | labels, captions, tabs, the top line |
| Reading | EB Garamond | none, the pieces have no sentences | sentences |

The page is personal, so the free versions of Signature December and Camiro are used. Those don't cover loading the fonts from a web page or sharing the files, so **the font files must not be added to this public repo**. The lettering is drawn ahead of time instead, as vector outlines of whole words, so it is sharp at any size. Never add a letter-by-letter set: that would be a font again.

- **The real words stay in the page.** Each phrase is a `.vh` span with the text, then a `.hand` or `.caps` span with the drawn words.
- **Script and large capitals** are one SVG file per word in `/assets/wedding/lettering/`. The font has dry-brush lines inside its strokes; they are filled in, because at phone size they look like cracks. Script is 3.4em tall, with the baseline 1.9em from the top, 0.8em before the word and 1em after it. Capitals are 1em tall, with the baseline 0.76em from the top.
- **Small capitals** (`.caps.small`) are shapes inside the page: one path per word in the `<svg class="words">` at the end of the file, placed with `<use>`. They take the color of the text around them, which is how the open tab turns white on black.
- **Changing a phrase:** reuse the words that exist, in any order. A new word has to be drawn from the font, on someone's own computer.
- **The terminal look** keeps plain text, so a label that changes has to change in both its `.paper` and its `.hack` span.

- **Script:** a stroke of 0.03em closes the brush lines to marker weight. Letters sit tight (-0.055em). The capitals and tails reach about 0.8em above the text box and 1.2em below it, so the script needs large margins.
- **Capitals:** always upper case, no letterspacing, lines close together (0.8 to 1.12). Camiro is narrow and light, so it is set larger than Viaoda Libre would be.
- **Scale:** in the artwork the script stands about 4.5 times as tall as the capitals beside it. Keep the jump big. Nothing sits halfway between the two.
- **Star:** Camiro draws a four-point star inside every O and Q. Don't add another.

| Step | Size on a 1440 px screen | On a phone |
|---|---|---|
| Names | 302 px | 101 px |
| Script, opening | 109 px | 32 px |
| Script, section | 72 px | 35 px |
| Heading | 91 px | 53 px |
| Detail | 49 px | 40 px |
| Tab | 30 px | 28 px, in the menu |
| Label, caption | 23 to 24 px | 20 to 23 px |
| Reading | 20 px | 18 px |

## Spacing

Measured on the artwork as a share of its width, then used as the page's own proportions.

| | In the artwork | On the page |
|---|---|---|
| Outer margin | 4.6 to 8.7% | 5%, at least 22 px; content stops at 1320 px |
| Picture beside text | 59% to 27% | columns of 59 to 38 |
| Gap from picture to text | 3% | 3%, 20 to 44 px |
| Gap between stacked frames | 1.9% | 1.9%, 14 to 28 px |
| Script overlapping a picture | 27% of the script's height | about a quarter |
| Between sections | large, uneven | 10%, 72 to 150 px |

- Text beside a picture stands on the picture's **bottom** line.
- Short closing lines hang from the **right** margin.
- Labels sit tight above their value, with much more space around the pair. Closeness is what groups them.
- **The script gets air.** Keep clear space above and below it, so its tall letters and tails never touch the tabs, the names or the sentence under it. It may cross a picture, never other text.
- **On a phone, the top line shows only the names, the date and the light or dark button**, in one row. The place and "together since 2022" are told again further down.

## The welcome

"Oh hello there", the photograph, the names and "are getting married" fit on one screen under the tabs, on any screen, without scrolling. Only the first tab has it; every other tab opens straight on its information.

- On a wide screen the names stand beside the photograph, on its bottom line. On a tall one everything stacks.
- The words are sized by the width or the height, whichever is less. The photograph gets what they leave, and is cropped from the top.
- Nothing else goes here: no button, no sentence.
- The terminal look has the same four things in the same places, and the same information on every tab.

## The bar

Seven tabs and the theme switch: RSVP (which reads Home on every other tab), Welcome Drinks, The Big Day, Travel, Q&A, Registry, About Us. It stays on screen in both looks, and each look has a bar of its own.

### On paper

- **At the top of a page it runs edge to edge. Scroll, and its sides come in around the tabs and settle as a floating pill.** It's the one thing on the page that floats, so it's the one thing with round ends, a shadow and a frosted ground.
- **It fires once, on its own clock.** A CSS scroll timeline flips `--stuck` after 24px, and transitions do the rest. Nothing follows the finger, and no script runs.
- **One spring moves everything**: sides, corners, names, drop. It goes past its mark once and comes home. Bounce 0.3 over 0.5s on a wide screen, which is 5% past. On a phone the trip is only 16px, so bounce 0.45 over 0.45s, 13% past, or about 2px. Those are the perceived times; the tails take 0.75s and 0.85s to settle.
- **Keep the overshoot a share of the trip.** A bounce in fixed pixels once made the phone's kick longer than its trip. Apple's guide calls 0.3 noticeable and more than 0.4 too much for most things; stay near it. Never let the trip stop and then start a second movement.
- **The bar is laid out as the pill,** and the names slide by `translate`. Don't animate padding, margin or width on them.
- **Where scroll timelines don't exist** the bar is always the pill. Where a visitor asks for less motion it changes in one step.
- **On a phone** (760px and under) the bar shows the open tab's name, the switch and a menu that opens all seven.
- **The pill's width is set by hand** in `--names`, the seven names' widths added up. A new or renamed tab has to change it.
- **The open tab** is white on a black pill of its own.

### In the terminal

One black row, edge to edge, with a green rule along the bottom. A thick bright line sits under the open tab, and steps along to the next one you open. That's the only thing that moves. It never changes shape.

- **One row, at every size.** No second level, no folding, no menu behind a button.
- **Where seven names don't fit, the row slides sideways.** The open tab is brought to the middle, `<` and `>` mark the side that has more, and the theme switch stays put at the end.
- **The prompt** sits under it and scrolls away.

## The ends of the page

- **The top has only the bar.**
- **The bottom line says who, where, since when and when,** with the days to go at the far right, counted by the date in New York. The number is a drawing like every other word: one file per day in `lettering/days/`.

## The schedule and the map

- The schedule is a list, one thing under the other: the time at two thirds of the size of what happens. The 3 in Camiro has a flat top and looks like a 5 when it is small, so never set a time smaller than this.
- The map is an inline drawing, printed like the photographs: white streets on black and one red star. The streets are the city's own center lines (NYC Open Data, Street Centerline), which need no credit line. It shows about three blocks around 29 Norman Ave, and the G stop.

## Pictures

- **They load in three steps:** a 16px blur in the page, a 120px copy, then the picture at 480, 800 or full width as AVIF, with JPEG behind it. Once the first screen is in, the page fetches every tab's pictures, for both looks, so a tab never waits. A new photo needs all of these, and no location data in the files.
- **Photographs only.** The drawings made of characters belong to the terminal look. They never appear here.
- **Black and white** for the photo booth feel: the opening, and the pets as a set of same-size, nearly square frames set close together.
- **Color** for the picture that opens The day, and for the album. Don't mix color and black and white inside a set.
- **Leave light space at the top** of a picture that the script crosses, like sky or a pale wall. Red gets lost on brick or dark water.
- **Not every section needs one.** Welcome drinks and Travel open with the script and space.
- **Captions run vertically** up the left edge, reading from the bottom. Keep them shorter than the picture is tall.

## Copy can change

The wording is expected to move, so nothing depends on a phrase's length:

- Script headings wrap to a second line, and still cross the picture.
- Text longer than its picture starts below the script instead of running into it.
- Details wrap within their column, and columns drop from four to two to one.

Two phrases are kept on one line: "Oh hello there" and "are getting married". If either gets longer, reduce its size in the CSS.

## Don't

- Set a detail (a time, a place, an address) in the script.
- Use the script twice in one view, or at a small size.
- Add borders, rounded corners, shadows or a tinted panel. The bar is the one exception.
- Rebuild either printed piece on the page.
- Use the character drawings from the terminal look.
