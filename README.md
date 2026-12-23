# DevStudio Portfolio

A React portfolio organized into reusable components and page sections using Vite. This is a structure-only refactor of the supplied project; the original design, copy, project data and application behavior are retained. Existing bugs and unfinished integrations are documented in `CODE_REVIEW.md` and are not fixed in this version.

## Requirements

- Node.js 22 or 24 LTS recommended (Node.js 18 or later is the original Vite 6 requirement).
- npm

## Run locally (Windows PowerShell or other terminals)

Extract the ZIP, open the extracted `devstudio-vite` folder in VS Code, and run:

```bash
npm ci
npm run dev
```

Open the local URL displayed by Vite (usually http://localhost:5173).

For a fresh dependency resolution rather than using the included lockfile, run `npm install` instead of `npm ci`.

If PowerShell blocks npm.ps1, run `npm.cmd ci` and `npm.cmd run dev` instead. If Node or npm is not recognized, first restart VS Code after installing Node.js and verify `node -v` and `npm.cmd -v`.

## Production build

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` folder using a Vite-compatible static hosting service. The form still needs a properly configured backend before launch.

## Project structure

```text
devstudio-vite/
├── src/
│   ├── components/
│   │   ├── AmbientBackground.jsx
│   │   ├── Header.jsx
│   │   ├── MobileMenu.jsx
│   │   ├── Footer.jsx
│   │   ├── ProjectInquiryForm.jsx
│   │   ├── ProjectMockup.jsx
│   │   └── ProjectModal.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Work.jsx
│   │   ├── Process.jsx
│   │   ├── Technologies.jsx
│   │   ├── WhyWorkWithMe.jsx
│   │   ├── Contact.jsx
│   │   └── FAQ.jsx
│   ├── data/
│   │   └── siteData.js
│   ├── hooks/
│   │   ├── index.js
│   │   └── useInquiryForm.js
│   ├── lib/
│   │   ├── firebase.js
│   │   ├── inquiry.js
│   │   └── profile.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── CODE_REVIEW.md
└── README.md
```

## Where to make changes

| Change | File |
| --- | --- |
| Website sections, layout and content | `src/sections/` |
| Navigation, modal and footer | `src/components/` |
| Projects, services, FAQs, contact and budget options | `src/data/siteData.js` |
| Inquiry form interface | `src/components/ProjectInquiryForm.jsx` |
| Inquiry form state and save logic | `src/hooks/useInquiryForm.js` |
| Validation and submission payload | `src/lib/inquiry.js` |
| Firebase setup | `src/lib/firebase.js` |
| Downloadable profile | `src/lib/profile.js` |
| Global CSS | `src/styles/index.css` |
| Ambient animation styles | `src/components/AmbientBackground.jsx` |

## Firebase configuration

The original app reads Firebase configuration from `globalThis.__firebase_config` and the optional authentication token from `globalThis.__initial_auth_token`. These host globals are preserved, and a normal Vite deployment does not provide them automatically. The example .env file contains commentary only and is not wired into Firebase initialization. Without working configuration, enabled authentication, and suitable database rules, inquiry saving cannot be verified or used reliably.

Review `CODE_REVIEW.md` before publishing the portfolio.
