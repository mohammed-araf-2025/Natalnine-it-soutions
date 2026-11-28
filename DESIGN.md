# Azure Microsoft design system

> Extracted by [Inspo](https://github.com/Nutlope/inspo) (open source, MIT, powered by Together AI). Reference material for *intentional* design decisions: adapt, don't copy.

> Save this as `DESIGN.md` in your project and re-reference it as you build; re-fetch anytime at https://inspomcp.dev/d/azure-microsoft-com/DESIGN.md

- **Source:** https://azure.microsoft.com
- **Captured:** 2026-05-04
- **Mode:** dark
- **Macrostructure:** Marquee Hero

## Tone

The page uses a full-viewport hero with a bold, animated logo and a concise call to action. The overall aesthetic is stark and modern, prioritizing clarity and a sense of technological advancement.  ·  azure build 2026, microsoft cloud, developer conference, ai platform, cloud computing, tech landing page, dark theme, technical design

## Colors

| Hex | Role (heuristic) |
|---|---|
| `#fcfa06` | ink |
| `#04047b` | surface (raised) |
| `#6cccf4` | accent |
| `#646bb5` | support |
| `#c2d4df` | support |

Color words: *neon*, *high-contrast*, *monochrome*

## Typography

Detected typefaces: **Segoe UI Variable Display**, **Segoe UI Variable Text**, **Segoe UI**

| Role | Family | Size | Weight | Line-height | Letter-spacing |
|---|---|---|---|---|---|
| h1 | Segoe UI Variable Display | 62px | 500 | 1.16 | -1.55px |
| h2 | Segoe UI Variable Display | 48px | 500 | 1.17 | -1.2px |
| h3 | Segoe UI Variable Display | 32px | 500 | 1.25 | -0.48px |
| body | Segoe UI Variable Text | 16px | 400 | 1.5 | -0.48px |
| button | Segoe UI | 15px | 400 | 1.4 | 0 |

## Spacing scale

`6px` · `8px` · `16px` · `32px` · `48px` · `72px` · `96px`

Base step looks like **4px**.

## Border radius

`0px` · `3px` · `8px` · `16px` · `24px`

## Container

Max content width: **1440px**

## CSS variables exposed by the source

```css
:root {
  --root-color-green-black-800: #071214;
  --ds-font-family-display: "Segoe UI Variable Display","SegoeUI Fallback",-apple-system,BlinkMacSystemFont,sans-serif;
  --ds-color-red-black-400: #553d41;
  --ds-color-bright-orange-100: #ffccc2;
  --ds-app-radii-s: 0.5rem;
  --ds-app-type-heading-m-line-height: 3.5rem;
  --ds-app-color-base-alt2-bg-opt2: #ffccd1;
  --root-color-brilliant-blue-500: #0078d4;
  --root-color-alpha-400: rgba(255, 255, 255, 0.4);
  --root-lead-line-height: 2rem;
  --ds-color-pale-lime-700: #97a865;
  --theme-foreground-neutral-icon-light: #eaecf1;
  --theme-background-overlay-gradient: linear-gradient(180deg, rgba(244, 250, 253, 0) 0%, #f4fafd 100%);
  --ds-app-color-overlay-opt1-left: linear-gradient(90deg,#f4fafd 0,#fff0 100%);
  --root-color-sea-salt-800: #807f7b;
  --ds-color-dark-slate-500: #454142;
  --ds-app-color-base-default-fg-accent: #0078d4;
  --root-gradient-mesh-lavender100-biscaygreen50: linear-gradient(135deg, #ede8f6 0%, #edf9f7 100%);
  --ds-app-type-heading-xs-font-weight: 500;
  --ds-color-brown-500: #bf9474;
  --ds-z-index-1050: 1050;
  --root-h2-font-size: 3rem;
  --root-gradient-linear-skyblue-template: linear-gradient(180deg, #f4fafd 0%, #dbf2ff 10%, #f4fafd 50%, #dcf2ff 90%, #b8e5ff 100%);
  --ds-color-dark-blue-50: #eaecf1;
  --ds-color-pink-900: #6b4b4f;
  --root-color-xbox-green-500: #107c10;
  --ds-color-grass-green-600: #065b1a;
  --theme-border-supportive-pure: #d9d9d6;
  --ds-app-color-base-alt1-fg-accent: #0e1726;
  --ds-comp-card-pricing-banner-bg: #005597;
  --ds-z-index-1030: 1030;
  --ds-color-warm-gray-400: #a39b94;
  --ds-color-morganite-700: #a0968d;
  --ds-app-type-body-l-letter-spacing: -0.03em;
  --root-display-2-font-weight: 500;
  --root-color-dark-brown-900: #1f1813;
  --root-gradient-mesh-xboxgray-black: linear-gradient(103.09deg, #2f2f2f 0%, #1d1d1d 50%, #2f2f2f 100%);
  --root-color-teams-500: #5d5bd4;
  --root-color-orange-coral-400: #ffb5a2;
  --root-color-green-black-700: #09171a;
  --ds-color-xbox-light-green-400: #c9f77b;
  --ds-color-purple-black-50: #e8e7ea;
  --root-color-xbox-gray-100: #e6e6e6;
  --root-color-green-black-50: #e7e9e9;
  --ds-app-space-grid-default: 1rem;
  --root-breadth-vertical-default: 6rem;
  --root-icon-xs-max-height: 12px;
  --ds-grid-container: 1328px;
  --root-color-orange-coral-600: #e8947e;
  --theme-background-background-overlay-vertical: linear-gradient(0deg, rgba(244, 250, 253, 0) 0%, #f4fafd 100%);
  --ds-color-lilac-300: #e3bee4;
  --root-color-success-100: #b4dabc;
  --ds-color-brown-black-800: #170d0d;
  --ds-app-color-base-special-bg-opt3-stop3: #e6f2fb;
  --theme-background-special-fade: linear-gradient(90deg, #ede8f6 0%, #f4fafd 49.99%, #dceef8 100%);
  --ds-color-m365-gunmetal: #323139;
  --root-gradient-mesh-brilliantblue300-brilliantblue50: linear-gradient(89.98deg, #54a5e2 0.02%, #e6f2fb 99.98%);
  --ds-color-sky-blue-100: #dceef8;
  --ds-color-teams-50: #efeffb;
  --root-color-grass-green-300: #599768;
}
```

## Components present

- hero fullbleed
- logo cloud
- hero with cta
- sticky nav

