# ZipBuilder AIMS

The commercial site for ZipBuilder’s Appliance Installation Management Software. Visitors can explore installation progress by floor and unit, review the workflow and join the launch waitlist.

![ZipBuilder landing page with a floor-by-floor preview of North Tower](public/share.jpg)

[Full tablet page](docs/tablet.png) · [Phone preview](docs/mobile.jpg) · [Unit tracker preview](docs/unit-tracker.jpg)

## Local development

Use Node.js 22 and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

## Check the production build

```sh
npm run check
npm run build
npm run preview
```

Vite builds the Svelte client. `scripts/prerender.mjs` renders the same components into `dist/index.html` so the content is readable before JavaScript loads. The browser then connects the interactive controls to that HTML.

## Editing the site

- `src/lib/installation.ts` contains the fictional North Tower project. The floor overview and unit tracker use the same 30 units.
- `public/brand.css` sets the colors and typography. Component styles live alongside the Svelte markup, with shared styles in `src/app.css`.
- `scripts/prepare-design.mjs` copies the required files from `.agents/skills/design-taste-frontend/assets` to `public/taste` before development and builds. Changes to generated copies are overwritten.
- `src/lib/WaitlistForm.svelte` posts the waitlist to Netlify Forms. Keep field names in sync with the hidden form in `index.html` that Netlify reads at deploy time. The confirmation page is `public/success.html`. The Vite preview server does not process signups.
