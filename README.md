<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="logo/lockup/svg/lockup-horizontal-on-dark.svg">
    <img src="logo/lockup/svg/lockup-horizontal-on-light.svg" alt="Nosebridge" height="56">
  </picture>
</p>

# Nosebridge brand

Logos, icons, favicons and colors for [Nosebridge](https://nosebridge.dev), an open-source SDK
for building apps for Meta's AI glasses. This repository is the single source of truth: other
repositories copy files from here instead of drawing their own.

**[Download the latest brand kit](https://github.com/nosebridge/brand/releases/latest)** (a zip
of every file), or browse the folders below.

## What's here

| Path                                         | What it is                                                                 |
| -------------------------------------------- | -------------------------------------------------------------------------- |
| [`source/`](source)                          | Masters (SVG). Every logo, icon and favicon file is generated from them    |
| [`logo/mark/`](logo/mark)                    | The mark on its own, transparent. PNGs at 64 to 1024 px, square            |
| [`logo/wordmark/`](logo/wordmark)            | "nosebridge" on its own. PNGs at 32 to 256 px tall                         |
| [`logo/lockup/`](logo/lockup)                | The mark and the name side by side. PNGs at 64 to 256 px tall              |
| [`logo/icon/`](logo/icon)                    | The mark on a solid square, for app stores, avatars and profile pictures   |
| [`favicon/`](favicon)                        | Favicons, app icons and a web manifest, ready to drop into a website       |
| [`social/`](social)                          | Organization avatar and images for link previews                           |
| [`colors/palette.json`](colors/palette.json) | Brand colors. `colors/tokens.css` is generated from it                     |
| [`scripts/export.mjs`](scripts/export.mjs)   | Generates the files above. CI runs it on every change to `source/`         |
| [`DESIGNER-BRIEF.md`](DESIGNER-BRIEF.md)     | What to ask a designer for, and the rules masters must follow              |

Each folder in `logo/` has an `svg/` and a `png/` folder.

## Colors

| Color          | Hex       | Figma variable                                    |
| -------------- | --------- | ------------------------------------------------- |
| Neutral        | `#2F323A` | `Colors/Foreground/fg-primary (900)`              |
| Brand          | `#5386E4` | `Component colors/Utility/Brand/utility-brand-500` |
| Brand light    | `#DEEBFF` | `Component colors/Utility/Brand/utility-brand-100` |
| White          | `#FFFFFF` | `Colors/Background/bg-primary`                    |

## Color variants

The mark, wordmark and lockup each come in these variants. Most are named after the
**background they go on**, not the theme they belong to.

| Variant    | Color         | Use it on                                                                 |
| ---------- | ------------- | ------------------------------------------------------------------------- |
| `on-light` | Neutral       | White and light backgrounds. The default                                  |
| `on-dark`  | Brand light   | Neutral and other dark backgrounds                                        |
| `brand`    | Brand         | White and light backgrounds, where the logo should stand out              |
| `black`    | `#000000`     | One-color printing, or where gray isn't allowed                           |
| `white`    | `#FFFFFF`     | The brand blue, photos, and other strong backgrounds                      |
| `adaptive` | both          | SVG only. Switches between `on-light` and `on-dark` with the viewer's theme |

App icons in [`logo/icon/`](logo/icon) are the mark at 61% of a solid square, as in Figma:

| Icon                    | Mark        | Background | Used for                                            |
| ----------------------- | ----------- | ---------- | --------------------------------------------------- |
| `icon-white-on-brand`   | White       | Brand      | The default: favicons' app icons, the social avatar |
| `icon-brand-on-neutral` | Brand light | Neutral    | Dark surfaces                                       |
| `icon-white-on-neutral` | White       | Neutral    | Dark surfaces, where the brand color isn't wanted   |

## Using the files

### On a website

Copy everything in [`favicon/`](favicon) to the root of the site, then add this to `<head>`:

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
```

The favicons use the mark in the brand color, which stands out on both light and dark tabs.
`favicon.ico` is the fallback for browsers that don't support SVG favicons. The app icons
(`apple-touch-icon.png`, `icon-*.png`) are `icon-white-on-brand`.

### In a README

Use a `<picture>` element so the logo follows GitHub's theme:

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/nosebridge/brand/main/logo/lockup/svg/lockup-horizontal-on-dark.svg">
  <img src="https://raw.githubusercontent.com/nosebridge/brand/main/logo/lockup/svg/lockup-horizontal-on-light.svg" alt="Nosebridge" height="40">
</picture>
```

For the mark alone, use `logo/mark/svg/mark-on-dark.svg` and `mark-on-light.svg` the same way.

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

Masters live in [`source/`](source): `mark.svg` (required), `wordmark.svg` and
`lockup-horizontal.svg`, plus `lockup-stacked.svg` and `mark-small.svg` once they exist. The
current masters come from the "Logos" section of the Nosebridge UI Kit in Figma. Each one is
drawn in `#000000` only, with outlined text. [DESIGNER-BRIEF.md](DESIGNER-BRIEF.md) lists every
rule and what to ask a designer for.

1. Open a pull request that changes a master or [`colors/palette.json`](colors/palette.json).
   You don't need to commit generated files.
2. The **Export assets** workflow checks the masters. It fails and names the file if one breaks
   a rule. Download the `brand-preview` artifact from the run to look at the results.
3. After the merge, the workflow regenerates everything and commits it to `main`.
4. After a visible change, a maintainer publishes a release. [CONTRIBUTING.md](CONTRIBUTING.md#releasing)
   has the steps, and [CHANGELOG.md](CHANGELOG.md) lists every version.

To export locally instead, run `npm install` and then `npm run export`.

PNGs of the mark and the icons are square. For other artwork, the number in a PNG's name is its
height in px, for example `wordmark-on-light-64.png`.

## Contributing

Requests for missing variants and reports of broken files are welcome as
[issues](https://github.com/nosebridge/brand/issues/new/choose). To change the files yourself,
read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The scripts are released under the [MIT License](LICENSE). The Nosebridge name and logos are
the project's marks and may only be used as described in [Usage rules](#usage-rules).
