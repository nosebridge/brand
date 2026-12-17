<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="logo/mark/svg/mark-on-dark.svg">
    <img src="logo/mark/svg/mark-on-light.svg" alt="Nosebridge logo" width="96" height="96">
  </picture>
</p>

# Nosebridge brand

Logos, favicons and colors for [Nosebridge](https://github.com/nosebridge). This repository is
the single source of truth: other repositories copy files from here instead of drawing their own.

## What's here

| Path                                         | What it is                                                                 |
| -------------------------------------------- | -------------------------------------------------------------------------- |
| [`source/`](source)                          | Masters (SVG). Every logo and favicon file is generated from them          |
| [`logo/mark/svg/`](logo/mark/svg)            | The mark as SVG, in each color variant                                     |
| [`logo/mark/png/`](logo/mark/png)            | The mark as PNG, transparent, at 64, 128, 256, 512 and 1024 px             |
| [`logo/wordmark/`](logo/wordmark)            | The name "Nosebridge" set as artwork. Not made yet                         |
| [`logo/lockup/`](logo/lockup)                | The mark and the wordmark together. Not made yet                           |
| [`favicon/`](favicon)                        | Favicons, app icons and a web manifest, ready to drop into a website       |
| [`social/`](social)                          | Organization avatar and images for link previews                          |
| [`colors/palette.json`](colors/palette.json) | Brand colors. `colors/tokens.css` is generated from it                     |
| [`scripts/export.mjs`](scripts/export.mjs)   | Generates the files above. CI runs it on every change to `source/`         |
| [`DESIGNER-BRIEF.md`](DESIGNER-BRIEF.md)     | What to ask a designer for, and the rules masters must follow              |

## Color variants

Variants are named after the **background they go on**, not the theme they belong to.

| Variant         | Mark color | Use it on                                                               |
| --------------- | ---------- | ----------------------------------------------------------------------- |
| `mark-on-light` | `#303030`  | White and light backgrounds. The default                                |
| `mark-on-dark`  | `#D4D4D4`  | Black and dark backgrounds                                              |
| `mark-black`    | `#000000`  | One-color printing, or where gray isn't allowed                         |
| `mark-white`    | `#FFFFFF`  | Photos and strong brand colors, where the gray marks don't stand out    |
| `mark-adaptive` | both       | SVG only. Switches between the two gray marks with the viewer's theme   |

## Using the files

### On a website

Copy everything in [`favicon/`](favicon) to the root of the site, then add this to `<head>`:

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
```

`favicon.svg` follows the browser's light or dark theme. `favicon.ico` is the fallback for
browsers that don't support SVG favicons.

### In a README

Use a `<picture>` element so the logo follows GitHub's theme:

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/nosebridge/brand/main/logo/mark/svg/mark-on-dark.svg">
  <img src="https://raw.githubusercontent.com/nosebridge/brand/main/logo/mark/svg/mark-on-light.svg" alt="Nosebridge logo" width="72" height="72">
</picture>
```

Linking to `raw.githubusercontent.com` is fine in READMEs. In apps and websites, copy the files
in instead: GitHub rate-limits those links and doesn't promise they will stay fast.

## Usage rules

- Leave clear space around the mark of at least a quarter of its width.
- Don't show the mark smaller than 16 px on screen.
- Don't recolor, stretch, rotate, outline or add effects to the mark. If none of the variants
  fits, open an issue.
- Use the logo to refer to Nosebridge. Don't use it in a way that suggests Nosebridge made or
  endorses something it didn't.

Nosebridge is not affiliated with or endorsed by Meta. Don't combine the Nosebridge logo with
Meta's logos or product marks.

## Changing the artwork

Masters live in [`source/`](source): `mark.svg` (required), plus `wordmark.svg`,
`lockup-horizontal.svg`, `lockup-stacked.svg` and `mark-small.svg` once they exist. Each one is
drawn in `#000000` only, with outlined text. [DESIGNER-BRIEF.md](DESIGNER-BRIEF.md) lists every
rule and what to ask a designer for.

1. Open a pull request that changes a master or [`colors/palette.json`](colors/palette.json).
   You don't need to commit generated files.
2. The **Export assets** workflow checks the masters. It fails and names the file if one breaks
   a rule. Download the `brand-preview` artifact from the run to look at the results.
3. After the merge, the workflow regenerates everything and commits it to `main`.
4. When a change is visible (a new shape or color), tag a release, for example `v1.1.0`, and
   update the copies in other repositories, such as
   [`nosebridge/.github`](https://github.com/nosebridge/.github/tree/main/profile).

To export locally instead, run `npm install` and then `npm run export`.

PNGs of the mark are square. For other artwork, the number in a PNG's name is its height in
px, for example `wordmark-on-light-64.png`.

## License

The scripts are released under the [MIT License](LICENSE). The Nosebridge name and logos are
the project's marks and may only be used as described in [Usage rules](#usage-rules).
