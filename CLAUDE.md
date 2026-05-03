# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

A single-page static marketing website for **UK AI Agents** (`ukaiagents.co.uk`) — a UK-based AI agent services company. The site is plain HTML/CSS/JS with no build tools, no framework, and no dependencies beyond a Google Fonts CDN import.

## Development

Open `index.html` directly in a browser — no server, build step, or package manager required. There are no lint, test, or compile commands.

For features that need a real HTTP context (e.g. testing form submission against a backend), serve locally with:

```bash
python3 -m http.server 8080
```

## Architecture

### File layout

| File | Purpose |
|---|---|
| `index.html` | All markup and page sections |
| `styles.css` | All styling, including responsive breakpoints |
| `script.js` | All interactivity — no external JS libraries |

### Design tokens

All colours, spacing, typography, shadows, and transitions are defined as CSS custom properties on `:root` at the top of `styles.css`. Always use these variables rather than hardcoding values:

```css
--color-primary: #6366f1
--color-accent: #06b6d4
--gradient-primary: linear-gradient(135deg, #6366f1, #06b6d4)
--color-bg / --color-surface / --color-surface-2   /* dark background layers */
--color-text / --color-text-muted
--radius / --radius-lg
--transition: 0.25s ease
--max-width: 1200px
```

### Page sections (in order)

`#hero` → `.trusted` → `#services` → `#how-it-works` → `#about` → `#contact` → `footer`

The navbar (`#navbar`) is `position: fixed` and gains the `.scrolled` class (backdrop blur + border) once `window.scrollY > 20`.

### JavaScript patterns

- **Scroll reveal**: Elements matching `.service-card, .step, .about-content, .about-visual, .contact-info, .contact-form, .trusted-logos` get a `.reveal` class added by JS, then `.reveal.visible` is applied via `IntersectionObserver` (threshold 0.12). New sections that should animate in on scroll must be added to this selector list in `script.js`.
- **Mobile nav**: The `#nav-links` list becomes a fullscreen overlay when `.open` is toggled. `document.body.style.overflow` is locked while open.
- **Metrics bar animation**: A second `IntersectionObserver` (threshold 0.5) on `.metrics-card` resets `.bar-fill` widths to `0%` then restores them, triggering the CSS `transition: width 1s ease`.
- **Agent status ticker**: A `setInterval` every 3 s increments the query/email counts in the hero agent cards (cosmetic demo only).
- **Contact form**: Submission is entirely client-side — `setTimeout` replaces the form with a `.form-success` div after 1.2 s. There is no backend endpoint.

### Responsive breakpoints

| Breakpoint | Layout changes |
|---|---|
| `≤ 1024px` | Services grid → 2 columns; hero/about/contact gaps reduced |
| `≤ 768px` | Nav becomes fullscreen overlay; hero → single column; services/steps → single column |
| `≤ 480px` | Footer links → single column; contact form padding reduced |
