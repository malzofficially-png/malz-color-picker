![Color Picker by MALZ OFFICIAL](assets/banner.svg)

# MALZ Color Picker

Build a five-color palette from one base color. Copy HEX, RGB and HSL values or export the palette as CSS.

**[Open Color Picker](https://malzofficially-png.github.io/malz-color-picker/)** · [Download ZIP](https://github.com/malzofficially-png/malz-color-picker/archive/refs/heads/main.zip) · [Mobile view](https://malzofficially-png.github.io/malz-color-picker/screenshots/mobile.png) · [Tests](https://github.com/malzofficially-png/malz-color-picker/actions)

**Bahasa Indonesia** — Pilih warna dasar, lalu coba **Triadic** atau **Monochrome**. Klik nilai warna untuk menyalinnya atau pilih **Export CSS** untuk mengunduh seluruh palet.

![MALZ Color Picker on desktop](https://malzofficially-png.github.io/malz-color-picker/screenshots/desktop.png)

## Try it

Choose a base color and switch between Analogous, Monochrome, Complementary and Triadic. Use **Shuffle** for a fresh starting color. Select a value to copy it or choose **Export CSS** to save `palette.css`.

## Tech stack

HTML, CSS and JavaScript. No build step is required.

## Installation

```sh
git clone https://github.com/malzofficially-png/malz-color-picker.git
cd malz-color-picker
python3 -m http.server 8000
```

Open [localhost](http://localhost:8000/) in a modern browser.

## Folder structure

| Path | Purpose |
| --- | --- |
| `index.html` | Accessible markup, search and social metadata |
| `css/` | Color themes, motion and responsive layout |
| `js/` | Interactions and application logic |
| `assets/` | Original SVG artwork, icon and banner |
| `tests/` | Playwright browser checks |
| `.github/workflows/` | Tests and GitHub Pages deployment |
| `screenshots/` | Generated during deployment by headless Chrome |

## Tests and deployment

Install Node.js 22 and Google Chrome. From the project root, run

```sh
npm install --no-save --ignore-scripts playwright-core@1.55.0
CHROME=$(command -v google-chrome) node tests/browser.cjs
```

Set `CHROME` to the local browser executable if it is installed elsewhere. The workflow checks four viewport widths and both themes. On a successful push to `main`, it deploys the app and screenshots to GitHub Pages with the source set to GitHub Actions.

## License and author

[MIT](LICENSE) · [MALZ OFFICIAL](https://github.com/malzofficially-png).

[Try MALZ Image Compressor](https://github.com/malzofficially-png/malz-image-compressor) · [Report a bug](https://github.com/malzofficially-png/malz-color-picker/issues)
