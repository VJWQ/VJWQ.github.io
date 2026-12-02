# vjwq.github.io

Source of my homepage, <https://vjwq.github.io/>. Plain HTML and CSS with no build step:
push to `master` and GitHub Pages serves it.

The layout is adapted from [Jon Barron's website](https://jonbarron.info/)
([source](https://github.com/jonbarron/jonbarron_website)).

## Files

| File | What it is |
| --- | --- |
| `index.html` | All the content. |
| `stylesheet.css` | The styles. |
| `site.js` | Plays the demo clips when a publication image is hovered or tapped. |
| `assets/` | Optimised images and clips that the page loads. |
| `imgs/`, `country/` | Original, full-size images that `assets/` is generated from. |
| `doc/` | BibTeX files and PDFs linked from the page. |
| `tools/make_assets.py` | Regenerates `assets/` from the originals. |

## Adding a paper

1. Put the figure in `imgs/` and run `python3 tools/make_assets.py imgs/<name>.png`.
2. In `index.html`, copy an `<article class="pub">` block, move it to the right place in the list and edit it.

## Editing the styles or the script

`index.html` loads `stylesheet.css?v=...` and `site.js?v=...`. After changing either file, bump the `?v=` value in
`index.html`; otherwise returning visitors can get the new page with the old cached file for a few minutes.

## Previewing locally

```
python3 -m http.server 8000    # then open http://localhost:8000
```
