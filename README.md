# NEXHALE — Static Website

A responsive, multi-page digital wellness brand website built with HTML5, CSS3 and vanilla JavaScript. It is designed for static hosting, including GitHub Pages.

## Project structure

```text
NEXHALE/
├── index.html
├── about.html
├── services.html
├── contact.html
├── install.html
├── blog.html
├── article1.html
├── article2.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── focus.svg
│   ├── orbit.svg
│   └── stillness.svg
└── assets/
    └── favicon.png
```

## Preview locally

1. Download or clone this repository.
2. Open the `NEXHALE` folder.
3. Double-click `index.html`, or use the VS Code **Live Server** extension for a local preview.
4. Test the navigation, mobile menu, service cards, FAQ accordion, contact validation and responsive layouts.

No build step or package installation is required.

## Deploy with GitHub Pages

1. Create a GitHub repository (for example, `nexhale-website`).
2. Upload the contents of this folder to the repository root. Make sure `index.html` is at the root, not inside another nested folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. The public address will appear in the Pages settings.

All internal links and asset paths are relative, so the site works from a GitHub project subpath.

## Before publishing

- Replace the placeholder contact email and location in `contact.html`.
- Replace `#` social links in `contact.html` and `css`/footer markup with the official Instagram, Facebook, TikTok and YouTube profile URLs.
- The contact form currently validates fields in the browser only. GitHub Pages does not run server-side code. Connect a hosted form service (such as Formspree) or your own backend before expecting to receive submissions.
- The install page provides browser-specific instructions only; automatic app installation requires a separate PWA manifest and service worker.
- The services and product descriptions are brand concept descriptions. Update them to match the actual product once available.
- The Google Fonts import is optional. If you want a fully offline site, remove the `@import` line in `css/style.css`; fallback system fonts will be used.

## Features

- Eight linked HTML pages, including a device selection and installation guide
- Responsive navigation and mobile menu
- Scroll reveal animations with reduced-motion support
- Interactive product replicas: Focus Ritual timer, Screen-time Insight dashboard, Mindful Pause breathing guide and Progress Tracking weekly view
- Interactive FAQ accordion
- Contact form validation with clear static-site limitation notice
- Cookie notice preference stored in local browser storage
- Back-to-top control
- Device-specific Add to Home Screen guidance (Android, iPhone, tablet and desktop)
- SEO title and description metadata
- Local SVG artwork and favicon
- No frameworks, build tools or paid dependencies

## Brand palette

- Obsidian Black `#111214`
- Warm Ivory `#F3EFE6`
- Muted Champagne `#C7AD7A`
- Deep Plum `#33263F`
- Soft Sage `#AFC6B2`
