# Nekoprogram Website

Source code for the official Nekoprogram website, built with Astro.

**Website:** https://nekoprogram.cat

## Features

- Multilingual pages in Catalan, Spanish, English, and Japanese
- Blog posts written in Markdown
- Anime content collection
- RSS feeds and sitemap
- Static deployment through GitHub Pages

## Development

Requirements:

- Node.js 22.12 or newer
- npm

Install dependencies:

```sh
npm install
```

Start the local development server:

```sh
npm run dev
```

The site is available at `http://localhost:4321/` by default.

## Commands

| Command | Action |
| :-- | :-- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run astro ...` | Run Astro CLI commands |

## Project Structure

```text
/
├── public/              # Static files and public images
├── src/
│   ├── assets/          # Source-managed images
│   ├── components/      # Reusable Astro components
│   ├── content/         # Blog and anime Markdown collections
│   ├── layouts/         # Shared page layouts
│   ├── pages/           # Routes and localized pages
│   └── styles/          # Global and page styles
├── astro.config.mjs     # Astro and internationalization configuration
└── package.json
```
