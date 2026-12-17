# Designer brief

What we need to complete the Nosebridge brand files. Nosebridge is an open-source SDK for building
apps for Meta's AI glasses. Most people will see the logo on GitHub, npm, the website
(nosebridge.dev) and the docs, at sizes from a 16 px browser tab up to a 1280 px banner.

You only need to deliver the **masters** (section 1). A script generates every color variant,
PNG size and favicon from them, so please don't export those by hand.

The mark already exists ([`source/mark.svg`](source/mark.svg)). Refine it if you want to, but
keep its shape recognizable.

## 1. Masters (SVG)

| File                       | What it is                                                     | Needed   |
| -------------------------- | -------------------------------------------------------------- | -------- |
| `mark.svg`                 | The symbol on its own. Square artboard                         | Yes      |
| `wordmark.svg`             | "Nosebridge" set in the brand typeface, text outlined          | Yes      |
| `lockup-horizontal.svg`    | Mark to the left of the wordmark                               | Yes      |
| `lockup-stacked.svg`       | Mark above the wordmark                                        | Yes      |
| `mark-small.svg`           | Simplified mark that stays clear at 16–32 px, for favicons     | Optional |

### Rules for every master

The export checks these and rejects a file that breaks them:

- **One color: `#000000`.** Draw everything in pure black. The script recolors it for light
  backgrounds, dark backgrounds, black and white.
- **No gradients, patterns, shadows or embedded bitmaps.**
- **Outline all text.** No `<text>` elements: the logo must not depend on installed fonts.
- **Set a `viewBox`.** Trim the artboard to the artwork, keeping the same margins on every
  master. The export adds padding where an icon needs it.

These aren't checked, but please follow them too:

- Prefer outlined shapes to strokes, so the artwork scales evenly.
- Flatten groups and transforms. Round coordinates to 2 or 3 decimal places.
- Figma: export as SVG with "Include 'id' attribute" off. Illustrator: SVG 1.1, styling set to
  "Presentation attributes".

**If the logo should use more than one color**, tell us before you start: the export currently
assumes a single color.

## 2. Colors

- The hex value of the mark on light backgrounds and on dark backgrounds. Today they are
  `#303030` and `#D4D4D4`.
- Background colors for app icons and the social avatar. Today this is white.
- Any accent colors the website and docs should use. Hex values are enough; we don't plan any
  print.

## 3. Typeface

- The name of the typeface used in the wordmark.
- A license that allows using it in a logo and on the web. Free fonts (SIL Open Font License)
  are easiest for an open-source project.
- Whether the website and docs should use the same typeface.

## 4. Usage rules

One page, or a Figma frame, showing:

- Clear space around the mark and the lockups.
- Minimum size on screen, in px.
- 4–6 examples of what not to do, such as stretching, recoloring or adding effects.

## 5. Social images

Design these as frames in the source file and export them as PNG:

| File                        | Size        | Where it's used                                  |
| --------------------------- | ----------- | ------------------------------------------------ |
| `og-image.png`              | 1200 × 630  | Link previews for nosebridge.dev and the docs    |
| `github-social-preview.png` | 1280 × 640  | Link previews for the GitHub repositories        |

Keep important content inside the middle 80%, because some sites crop the edges. The social
avatar (1024 × 1024, the mark on white) is generated. Tell us if you would like it to look
different.

## 6. Source file and rights

- The editable source: a Figma file with edit access for the maintainers, or `.fig` / `.ai`
  files.
- Written confirmation that Nosebridge owns the logo and may use and change it. That can be a
  line in your invoice or an email.

## How to hand off

Either open a pull request that adds the masters to [`source/`](source) and the social images to
[`social/`](social), or send the files and we'll add them. Within a pull request, the
**Export assets** check shows whether the masters pass the rules above. Its summary has a
`brand-preview` download with every generated file, so you can check the results.
