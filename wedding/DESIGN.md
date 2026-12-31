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
| Marker | `#BF1E2D` | the script. Otherwise only the star on the open tab (on a phone, the tab itself), the easter egg, hover and focus |

There are no greys. Less important text is smaller, not paler. The red is read from the artwork.

## Type

| Voice | Font on the page | In the artwork | Use |
|---|---|---|---|
| Script | WindSong, medium | Signature December | one phrase per view |
| Capitals | Viaoda Libre | Camiro | names, headings, labels, details, captions, tabs |
| Reading | EB Garamond | none, the pieces have no sentences | sentences |

All three come from Google Fonts with open licenses. The script and the capitals are stand-ins, the closest matches found among about 100 candidates. The pieces themselves use Signature December and Camiro, which are free for personal use only and may not be shared as files, so they must not be added to this public repo. Camiro has the star drawn into its capital O. To switch, change `--script` and `--caps`.

- **Script:** a stroke of 0.028em thickens the font to marker weight. Letters sit slightly tight (-0.035em) and words slightly wide (+0.12em).
- **Capitals:** always upper case, no letterspacing, lines close together (0.86 to 1.12).
- **Scale:** in the artwork the script stands about 4.5 times as tall as the capitals beside it. Keep the jump big. Nothing sits halfway between the two.
- **Star:** a four-point star inside one O of a phrase, as the pieces do in small capitals. Use it for the venue and for "Questions". The same star, in red, marks the open tab.

| Step | Size on a 1440 px screen | On a phone |
|---|---|---|
| Names | 204 px | 98 px |
| Script, opening | 148 px | 51 px |
| Script, section | 112 px | 51 px |
| Heading | 86 px | 43 px |
| Detail | 39 px | 30 px |
| Label, caption | 16 to 19 px | 15 to 16 px |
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

## Pictures

- **They load in three steps:** a 16px blur in the page, a 120px copy, then the picture at 480, 800 or full width as AVIF, with JPEG behind it. A new photo needs all of these, and no location data in the files.
- **Photographs only.** The drawings made of characters belong to the terminal look. They never appear here.
- **Black and white** for the photo booth feel: the opening, and the pets as a set of same-size, nearly square frames set close together.
- **Color** for the picture that opens The day, and for the album. Don't mix color and black and white inside a set.
- **Leave light space at the top** of a picture that the script crosses, like sky or a pale wall. Red gets lost on brick or dark water.
- **Not every section needs one.** The next day and Travel open with the script and space.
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
- Add borders, rounded corners, shadows or a tinted panel.
- Rebuild either printed piece on the page.
- Use the character drawings from the terminal look.
