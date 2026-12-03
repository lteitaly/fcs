<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
  <img src="assets/logo.svg" alt="FCS logo" width="237">
</picture>

# LTE ITALY Frequency Color System (FCS)

FCS is LTE ITALY's color system for mobile radio frequency bands. It is used by LTE ITALY and by other parts of the Italian cell site community, and **you, the reader, are free to use it too**: in your maps, apps, spreadsheets, charts or documentation.

This repository is basically the documentation of those colors, plus a few ready-to-use files. Using the same colors everywhere means a band can be recognised at a glance, whichever tool you are looking at.

![All FCS colors](assets/swatches.svg)

## Colors

**B** is an LTE (4G) band, **N** is an NR (5G) band. Matching LTE and NR bands share the same colors.

<!-- colors:start -->
| Band | Technology | Frequency | Color | Text / label | Marker background | Marker foreground |
| --- | --- | --- | --- | --- | --- | --- |
| **B1** | LTE | 2100 MHz | Orange | `#ee8700` | `#c26e00` | `#ff9000` |
| **B3** | LTE | 1800 MHz | Green | `#81a83d` | `#81a83d` | `#acda5c` |
| **B7** | LTE | 2600 MHz | Magenta | `#b0006f` | `#b00070` | `#ff00a2` |
| **B8** | LTE | 900 MHz | Brown | `#6c441d` | `#4e342e` | `#795548` |
| **B20** | LTE | 800 MHz | Turquoise | `#00a7a1` | `#00a7a1` | `#00d9d1` |
| **B28** | LTE | 700 MHz | Dark green | `#0e6e57` | `#14845f` | `#1aaa7a` |
| **B32** | LTE | 1500 MHz | Purple | `#9400bf` | `#9400bf` | `#bd00f3` |
| **B38** | LTE | 2600 MHz | Blue | `#132aa0` | `#001474` | `#132aa0` |
| **B40** | LTE | 2300 MHz | Dark blue | `#014985` | `#014985` | `#1a5db8` |
| **N1** | NR | 2100 MHz | Orange | `#ee8700` | `#c26e00` | `#ff9000` |
| **N3** | NR | 1800 MHz | Green | `#81a83d` | `#81a83d` | `#acda5c` |
| **N7** | NR | 2600 MHz | Magenta | `#b0006f` | `#b00070` | `#ff00a2` |
| **N8** | NR | 900 MHz | Brown | `#6c441d` | `#4e342e` | `#795548` |
| **N20** | NR | 800 MHz | Turquoise | `#00a7a1` | `#00a7a1` | `#00d9d1` |
| **N28** | NR | 700 MHz | Dark green | `#0e6e57` | `#14845f` | `#1aaa7a` |
| **N32** | NR | 1500 MHz | Purple | `#9400bf` | `#9400bf` | `#bd00f3` |
| **N38** | NR | 2600 MHz | Blue | `#132aa0` | `#001474` | `#132aa0` |
| **N78** | NR | 3600 MHz | Red | `#dd0000` | `#a31919` | `#dd0000` |
| **N257** | NR | 26 GHz | Salmon | `#ff8b66` | `#c98571` | `#f4ac94` |
| **N258** | NR | 26 GHz | Salmon | `#ff8b66` | `#c98571` | `#f4ac94` |
| No data | - | - | Grey | `#757575` | `#757575` | `#9e9e9e` |
<!-- colors:end -->

## Which color to use

| Role | Use it for |
| --- | --- |
| Text / label | Band names in text, or as a badge background with white text |
| Marker background | The darker, outer part of a map marker |
| Marker foreground | The lighter, inner part of a map marker |

Text and marker colors are tuned separately, so they are not always identical (B8 and N78 are examples).

- Always show the band name next to the color. Some colors are hard to tell apart, especially for color-blind readers, and not every color has enough contrast for small text.
- Bands on the same frequency can have different colors: B7 is magenta, B38 is blue.
- Frequencies are nominal. N257 and N258 are both shown as 26 GHz.
- A color in this list does not mean the band is in use in Italy or by every operator.
- Use the grey "No data" color when the band is unknown.

## Files

| File | Content |
| --- | --- |
| [`colors.json`](colors.json) | The source of truth |
| [`dist/fcs.css`](dist/fcs.css) | CSS custom properties and `.fcs-text-*` / `.fcs-bg-*` classes |
| [`dist/fcs.scss`](dist/fcs.scss) | SCSS variables |
| [`dist/fcs.js`](dist/fcs.js) | JavaScript module, with types in [`dist/fcs.d.ts`](dist/fcs.d.ts) |
| [`dist/fcs.gpl`](dist/fcs.gpl) | Palette for GIMP, Inkscape and Krita |
| [`assets/swatches.svg`](assets/swatches.svg) | Visual overview |
| [`assets/logo.svg`](assets/logo.svg), [`assets/logo-dark.svg`](assets/logo-dark.svg) | Logo for light and dark backgrounds |

## Usage

Download the file you need, or copy the hex values from the table.

CSS:

```html
<link rel="stylesheet" href="fcs.css">
<span class="fcs-bg-b20">B20</span>
<span class="fcs-text-n78">N78</span>
```

JavaScript:

```js
import { bands, fallback } from './fcs.js';

const { markerBackground, markerForeground } = bands.B3 ?? fallback;
```

## Contributing

Suggestions and corrections are welcome through issues and pull requests. Edit `colors.json`, then regenerate the other files and the table above:

```bash
node scripts/build.mjs
```

## License

[MIT](LICENSE). Use it freely.
